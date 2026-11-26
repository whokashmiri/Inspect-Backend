import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  loginSchema,
  refreshSchema,
  completeProfileSchema,
  requestSignupOtpSchema,
  verifySignupOtpSchema,
  setSignupPasswordSchema,

  requestPasswordResetOtpSchema,
verifyPasswordResetOtpSchema,
resetPasswordSchema,
deleteAccountSchema,
} from "../validators/auth.validators.js";

const router = Router();

// SIGNUP WITH OTP
router.post(
  "/signup/request-otp",
  validate(requestSignupOtpSchema),
  asyncWrap(authController.requestSignupOtp)
);

router.post(
  "/signup/verify-otp",
  validate(verifySignupOtpSchema),
  asyncWrap(authController.verifySignupOtp)
);

router.post(
  "/signup/set-password",
  validate(setSignupPasswordSchema),
  asyncWrap(authController.setSignupPassword)
);


// FORGOT / RESET PASSWORD
router.post(
  "/forgot-password/request-otp",
  validate(requestPasswordResetOtpSchema),
  asyncWrap(authController.requestPasswordResetOtp)
);

router.post(
  "/forgot-password/verify-otp",
  validate(verifyPasswordResetOtpSchema),
  asyncWrap(authController.verifyPasswordResetOtp)
);

router.post(
  "/forgot-password/reset",
  validate(resetPasswordSchema),
  asyncWrap(authController.resetPassword)
);

// DELETE ACCOUNT (public – verified by phone + password)
router.post(
  "/delete-account",
  validate(deleteAccountSchema),
  asyncWrap(authController.deleteAccount)
);

// LOGIN
router.post(
  "/login",
  validate(loginSchema),
  asyncWrap(authController.login)
);

// REFRESH
router.post(
  "/refresh",
  validate(refreshSchema),
  asyncWrap(authController.refresh)
);

// AUTH USER
router.get(
  "/me",
  authenticate,
  asyncWrap(authController.me)
);

router.put(
  "/me/profile",
  authenticate,
  validate(completeProfileSchema),
  asyncWrap(authController.completeProfile)
);

// LOGOUT
router.post(
  "/logout",
  authenticate,
  asyncWrap(authController.logout)
);

// COMPANIES
router.get(
  "/companies",
  authenticate,
  asyncWrap(authController.companies)
);

function asyncWrap(fn) {
  return (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);
}

export default router;