import { Router } from "express";
import { Role } from "@prisma/client";
import { getListings, createBooking, createReview } from "../controllers/guest.controller";
import { requireAuth, requireRole } from "../middleware/auth";
import { dailyLimit } from "../middleware/dailyLimit";

const router = Router();

router.get("/listings", dailyLimit(), getListings);
router.post("/bookings", requireAuth, requireRole([Role.GUEST]), createBooking);
router.post("/reviews", requireAuth, requireRole([Role.GUEST]), createReview);

export default router;
