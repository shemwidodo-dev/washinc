import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit({
  legacyHeaders: false,
  standardHeaders: "draft-7",
  windowMs: 15 * 60 * 1000, //15 minutes
  limit: 10, //limit each IP to 10 requests per windowsMs
  message: { message: "Too many requests, please try again later" },
  skipSuccessfulRequests: true,
});

export const registerLimiter = rateLimit({
  legacyHeaders: false,
  standardHeaders: "draft-7",
  windowMs: 60 * 60 * 1000, //60 minutes
  limit: 5, //limit each IP to 5 requests per windowsMs
  message: { message: "Too many requests, please try again later" },
});

export const trackingLimiter = rateLimit({
  legacyHeaders: false,
  standardHeaders: "draft-7",
  windowMs: 15 * 60 * 1000, //15 minutes
  limit: 30, //limit each IP to 30 requests per windowsMs
  message: { message: "Too many requests, please try again later" },
});
