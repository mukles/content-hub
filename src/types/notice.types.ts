import { Document } from "mongoose";

export interface INoticeItem {
  title: string;
  description: string;
  image?: string;
}

export interface INotice extends Document {
  id?: string;
  enable: boolean;
  title: string;
  description?: string;
  notices: INoticeItem[];
  createdAt: Date;
  updatedAt: Date;
}
export interface CreateNoticeRequest {
  enable?: boolean;
  title: string;
  description?: string;
  notices?: INoticeItem[];
}

export interface UpdateNoticeRequest {
  title?: string;
  description?: string;
  notices?: INoticeItem[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}
