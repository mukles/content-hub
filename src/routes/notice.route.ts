import { Router } from "express";
import { NoticeController } from "../controllers/notice.controller";
import { validateRequest } from "../middleware/validation.middleware";
import {
  addNoticeItemSchema,
  createNoticeSchema,
  updateNoticeSchema,
} from "../validation/notice.validation";

const router = Router();

// Notice CRUD routes
router.get("/", NoticeController.getAllNotices);

router.get("/:id", NoticeController.getNoticeById);

router.post(
  "/",
  validateRequest(createNoticeSchema),
  NoticeController.createNotice
);

router.put(
  "/:id",
  validateRequest(updateNoticeSchema),
  NoticeController.updateNotice
);

router.delete("/:id", NoticeController.deleteNotice);

// Toggle notice status
router.patch("/:id/toggle", NoticeController.toggleNoticeStatus);

// Notice items routes
router.post(
  "/:id/items",
  validateRequest(addNoticeItemSchema),
  NoticeController.addNoticeItem
);

router.get("/items/:itemId", NoticeController.getNoticeItem);

router.put(
  "/:id/items/:itemId",
  validateRequest(addNoticeItemSchema),
  NoticeController.updateNoticeItem
);

router.delete("/:id/items/:itemId", NoticeController.deleteNoticeItem);

export default router;
