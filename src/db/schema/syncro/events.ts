import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { importanceEnum, eventSourceEnum } from "./enums.js";
import { coreUsers, coreGroups } from "@gasshapp-core/db";

export const syncroEvents = pgTable("syncro_events", {
  id: uuid().primaryKey().defaultRandom(),
  creatorUserId: uuid("creator_user_id")
    .notNull()
    .references(() => coreUsers.id),
  groupId: uuid("group_id").references(() => coreGroups.id),
  title: varchar({ length: 200 }).notNull(),
  description: text(),
  location: text(),
  startTime: timestamp("start_time", { withTimezone: true, mode: "string" }).notNull(),
  endTime: timestamp("end_time", { withTimezone: true, mode: "string" }).notNull(),
  importance: importanceEnum().default("medium"),
  source: eventSourceEnum().default("manual"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).defaultNow(),
});
