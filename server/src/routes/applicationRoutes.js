import { Router } from "express";
import {
  addInterview, createApplication, deleteApplication, deleteInterview,
  getApplication, listApplications, updateApplication
} from "../controllers/applicationController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.route("/").get(listApplications).post(createApplication);
router.route("/:id").get(getApplication).put(updateApplication).delete(deleteApplication);
router.post("/:id/interviews", addInterview);
router.delete("/:id/interviews/:interviewId", deleteInterview);
export default router;
