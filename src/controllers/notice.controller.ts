import { NextFunction, Request, Response } from "express";
import Notice from "../models/Notice";
import {
  ApiResponse,
  CreateNoticeRequest,
  INoticeItem,
  UpdateNoticeRequest,
} from "../types/notice.types";

export class NoticeController {
  // Get single notice item by itemId
  static async getNoticeItem(req: Request, res: Response, next: NextFunction) {
    try {
      const { itemId } = req.params;

      // Find notice containing this item
      const notice = await Notice.findOne(
        { "notices.id": itemId },
        { "notices.$": 1 }
      );

      if (!notice || !notice.notices.length) {
        return res.status(404).json({
          success: false,
          message: "Notice item not found",
        });
      }

      const item = notice.notices[0];

      return res.status(200).json({
        success: true,
        message: "Notice item retrieved successfully",
        data: item,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all notices
  static async getAllNotices(req: Request, res: Response, next: NextFunction) {
    try {
      const notices = await Notice.findOne();
      if (notices && Array.isArray(notices.notices)) {
        // Sort notice items by creation order (latest first)
        notices.notices = [...notices.notices].reverse();
      }
      const response: ApiResponse<any> = {
        success: true,
        message: "Notices retrieved successfully",
        data: notices,
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  // Get notice by ID
  static async getNoticeById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const notice = await Notice.findById(id);

      if (!notice) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice not found",
        };
        return res.status(404).json(response);
      }

      const response: ApiResponse<typeof notice> = {
        success: true,
        message: "Notice retrieved successfully",
        data: notice,
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  // Create new notice
  static async createNotice(req: Request, res: Response, next: NextFunction) {
    try {
      const noticeData: CreateNoticeRequest = req.body;
      const notice = new Notice(noticeData);
      await notice.save();

      const response: ApiResponse<typeof notice> = {
        success: true,
        message: "Notice created successfully",
        data: notice,
      };

      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }

  // Update notice
  static async updateNotice(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const updateData: UpdateNoticeRequest = req.body;

      const notice = await Notice.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });

      if (!notice) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice not found",
        };
        return res.status(404).json(response);
      }

      const response: ApiResponse<typeof notice> = {
        success: true,
        message: "Notice updated successfully",
        data: notice,
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  // Delete notice
  static async deleteNotice(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const notice = await Notice.findByIdAndDelete(id);

      if (!notice) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice not found",
        };
        return res.status(404).json(response);
      }

      const response: ApiResponse<null> = {
        success: true,
        message: "Notice deleted successfully",
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  // Toggle notice enable/disable
  static async toggleNoticeStatus(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;
      const notice = await Notice.findById(id);

      if (!notice) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice not found",
        };
        return res.status(404).json(response);
      }

      notice.enable = !notice.enable;
      await notice.save();

      const response: ApiResponse<typeof notice> = {
        success: true,
        message: `Notice ${
          notice.enable ? "enabled" : "disabled"
        } successfully`,
        data: notice,
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  // Add notice item to existing notice
  static async addNoticeItem(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const noticeItemData: INoticeItem = req.body;

      const notice = await Notice.findById(id);

      if (!notice) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice not found",
        };
        return res.status(404).json(response);
      }

      notice.notices.push(noticeItemData);
      await notice.save();

      const response: ApiResponse<typeof notice> = {
        success: true,
        message: "Notice item added successfully",
        data: notice,
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  // Update notice itemId
  static async updateNoticeItem(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id, itemId } = req.params;
      const updateData: Partial<INoticeItem> = req.body;

      const notice = await Notice.findById(id);

      if (!notice) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice not found",
        };
        return res.status(404).json(response);
      }

      // Find subdocument by custom id
      const noticeItem = notice.notices.find(
        (item: any) => String(item.id) === String(itemId)
      );

      if (!noticeItem) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice item not found",
        };
        return res.status(404).json(response);
      }

      // Update fields (only provided ones)
      Object.assign(noticeItem, updateData);

      await notice.save();

      const response: ApiResponse<typeof notice> = {
        success: true,
        message: "Notice item updated successfully",
        data: notice,
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  // Delete notice item
  static async deleteNoticeItem(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id, itemId } = req.params;

      const notice = await Notice.findById(id);

      if (!notice) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice not found",
        };
        return res.status(404).json(response);
      }

      // Filter out the item with matching id
      const initialLength = notice.notices.length;
      notice.notices = notice.notices.filter(
        (item: any) => String(item.id) !== String(itemId)
      );

      if (notice.notices.length === initialLength) {
        const response: ApiResponse<null> = {
          success: false,
          message: "Notice item not found",
        };
        return res.status(404).json(response);
      }

      await notice.save();

      const response: ApiResponse<typeof notice> = {
        success: true,
        message: "Notice item deleted successfully",
        data: notice,
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}
