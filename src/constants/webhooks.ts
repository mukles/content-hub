export enum NoticeWebhookEvent {
  CREATE = "notices/create",
  UPDATE = "notices/update",
  DELETE = "notices/delete",
  PUBLISH = "notices/publish",
  UNPUBLISH = "notices/unpublish",
}

export enum MeetingMinutesWebhookEvent {
  CREATE = "meeting-minutes/create",
  UPDATE = "meeting-minutes/update",
  DELETE = "meeting-minutes/delete",
  APPROVE = "meeting-minutes/approve",
}

export const TAGS = {
  notices: "notices",
  meetingMinutes: "meeting-minutes",
} as const;
