import { Request, Response } from "express";
import { queryListingSchema } from "../schemas/listing.schema";
import { bookStaySchema } from "../schemas/booking.schema";
import { reviewSchema } from "../schemas/review.schema";
import { asyncHandler } from "../utils/asyncHandler";
import { queryListings } from "../services/listing.service";
import { bookStay } from "../services/booking.service";
import { reviewStay } from "../services/review.service";
import { AppError } from "../utils/errors";

export const getListings = asyncHandler(async (req: Request, res: Response) => {
  const filters = queryListingSchema.parse(req.query);
  const result = await queryListings(filters);
  res.json(result);
});

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError("Authentication required", 401);
  }
  const payload = bookStaySchema.parse(req.body);
  const booking = await bookStay(req.user.userId, payload);
  res.status(201).json(booking);
});

export const createReview = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AppError("Authentication required", 401);
  }
  const payload = reviewSchema.parse(req.body);
  const review = await reviewStay(req.user.userId, payload);
  res.status(201).json(review);
});
