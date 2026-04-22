import { Router, type IRouter } from "express";
import Stripe from "stripe";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const stripeSecret = process.env["STRIPE_SECRET_KEY"];
if (!stripeSecret) {
  logger.warn("STRIPE_SECRET_KEY not set — Stripe routes will return 500");
}

const stripe = stripeSecret ? new Stripe(stripeSecret) : null;

type PlanKey = "starter" | "growth" | "pro";
type Interval = "month" | "year";

const PLANS: Record<
  PlanKey,
  { name: string; description: string; monthly: number; yearly: number }
> = {
  starter: {
    name: "Core X — Starter",
    description: "Member management, attendance, billing, basic reports for up to 300 members.",
    monthly: 12000,
    yearly: 9600,
  },
  growth: {
    name: "Core X — Growth",
    description: "Everything in Starter + POS, inventory, employees, plans, mobile app, up to 1000 members.",
    monthly: 25000,
    yearly: 20000,
  },
  pro: {
    name: "Core X — Pro",
    description: "Everything in Growth + advanced analytics, custom reports, roles, priority support, unlimited members.",
    monthly: 45000,
    yearly: 36000,
  },
};

router.post("/create-checkout-session", async (req, res) => {
  try {
    if (!stripe) {
      return res
        .status(500)
        .json({ error: "Stripe is not configured on the server." });
    }

    const { plan, interval, origin } = req.body as {
      plan?: string;
      interval?: string;
      origin?: string;
    };

    if (!plan || !(plan in PLANS)) {
      return res.status(400).json({ error: "Invalid plan." });
    }
    if (interval !== "month" && interval !== "year") {
      return res.status(400).json({ error: "Invalid interval." });
    }

    const planConfig = PLANS[plan as PlanKey];
    const intervalKey = interval as Interval;
    const monthlyAmount =
      intervalKey === "year" ? planConfig.yearly : planConfig.monthly;

    const baseUrl =
      origin ||
      (process.env["REPLIT_DOMAINS"]?.split(",")[0]
        ? `https://${process.env["REPLIT_DOMAINS"]?.split(",")[0]}`
        : "http://localhost:5173");

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "pkr",
            unit_amount: monthlyAmount * 100,
            recurring: {
              interval: intervalKey,
            },
            product_data: {
              name: `${planConfig.name} (${intervalKey === "year" ? "Yearly" : "Monthly"})`,
              description: planConfig.description,
            },
          },
        },
      ],
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/cancel`,
      metadata: {
        plan,
        interval: intervalKey,
      },
    });

    return res.json({ url: session.url, id: session.id });
  } catch (err) {
    logger.error({ err }, "Failed to create Stripe checkout session");
    const message =
      err instanceof Error ? err.message : "Failed to create checkout session";
    return res.status(500).json({ error: message });
  }
});

router.get("/session/:id", async (req, res) => {
  try {
    if (!stripe) {
      return res
        .status(500)
        .json({ error: "Stripe is not configured on the server." });
    }
    const session = await stripe.checkout.sessions.retrieve(req.params.id);
    return res.json({
      id: session.id,
      status: session.status,
      payment_status: session.payment_status,
      customer_email: session.customer_details?.email ?? null,
      amount_total: session.amount_total,
      currency: session.currency,
      metadata: session.metadata ?? {},
    });
  } catch (err) {
    logger.error({ err }, "Failed to retrieve Stripe session");
    return res.status(500).json({ error: "Failed to retrieve session." });
  }
});

export default router;
