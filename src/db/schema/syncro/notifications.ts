import {
  pgTable,
  uuid,
  boolean,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import { notificationTypeEnum, importanceEnum } from "./enums.js";
import { coreUsers } from "@gasshapp-core/db";

export const syncroNotifications = pgTable(
  "syncro_notifications",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => coreUsers.id),
    sourceType: notificationTypeEnum("source_type").notNull(),
    sourceId: uuid("source_id").notNull(),
    importance: importanceEnum().default("medium"),
    isRead: boolean("is_read").default(false),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).defaultNow(),
  },
  (t) => [
    index("syncro_notifications_user_read_idx").on(t.userId, t.isRead),
  ],
);
