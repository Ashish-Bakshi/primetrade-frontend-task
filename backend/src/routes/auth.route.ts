import { Router } from "express";
import { login, register, getProfile, updateProfile, deleteProfile } from "../controllers/auth.controller";
import { protect } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { registerSchema, loginSchema, updateProfileSchema } from "../validators/auth.schema";

const router = Router();

router.post("/register", validate(registerSchema) ,register);
router.post("/login", validate(loginSchema) ,login);

router.route("/profile")
    .get(protect, getProfile)
    .put(protect, validate(updateProfileSchema), updateProfile)
    .delete(protect, deleteProfile);

export default router;
