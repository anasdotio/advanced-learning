import { Router } from "express";
import * as fileController from "../controllers/file.controller.js";

const router = Router();

router.get("/", fileController.getFiles);
router.get("/content/:fileName", fileController.getContent);
router.put("/content/:fileName", fileController.updateContent);

export default router;
