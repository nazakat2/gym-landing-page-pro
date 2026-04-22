import { Router, type IRouter } from "express";
import healthRouter from "./health";
import stripeRouter from "./stripe";
import leadsRouter from "./leads";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/stripe", stripeRouter);
router.use("/leads", leadsRouter);

export default router;
