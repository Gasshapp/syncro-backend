import { pgEnum } from "drizzle-orm/pg-core";

export const planEnum = pgEnum("plan", ["free", "pro", "business"]);

export const importanceEnum = pgEnum("importance", [
  "low",
  "medium",
  "high",
  "critical",
]);

export const trustLevelEnum = pgEnum("trust_level", [
  "none",
  "low",
  "medium",
  "high",
  "full",
]);

export const visibilityModeEnum = pgEnum("visibility_mode", [
  "normal",
  "public",
  "ghost",
]);

export const eventSourceEnum = pgEnum("event_source", [
  "manual",
  "google",
  "outlook",
  "ical",
]);

export const requestStatusEnum = pgEnum("request_status", [
  "pending",
  "accepted",
  "declined",
  "expired",
  "cancelled",
]);

export const rsvpStatusEnum = pgEnum("rsvp_status", [
  "pending",
  "available",
  "unavailable",
]);

export const detailLevelEnum = pgEnum("detail_level", [
  "only_busy",
  "title_only",
  "full_details",
]);

export const notificationTypeEnum = pgEnum("notification_type", [
  "urgency_alert",
  "scheduling_request",
  "group_invite",
]);
