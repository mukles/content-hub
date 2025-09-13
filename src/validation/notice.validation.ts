import Joi from "joi";

const noticeItemSchema = Joi.object({
  title: Joi.string().required().max(200).trim(),
  description: Joi.string().required().max(500).trim(),
  image: Joi.string().uri().optional().allow(""),
});

export const createNoticeSchema = Joi.object({
  enable: Joi.boolean().optional(),
  title: Joi.string().required().max(200).trim(),
  description: Joi.string().optional().max(1000).trim().allow(""),
  notices: Joi.array().items(noticeItemSchema).optional(),
});

export const updateNoticeSchema = Joi.object({
  enable: Joi.boolean().optional(),
  title: Joi.string().optional().max(200).trim(),
  description: Joi.string().optional().max(1000).trim().allow(""),
  notices: Joi.array().items(noticeItemSchema).optional(),
});

export const addNoticeItemSchema = Joi.object({
  title: Joi.string().required().max(200).trim(),
  description: Joi.string().required().max(500).trim(),
  image: Joi.string().uri().optional().allow(""),
});
