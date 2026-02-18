import {
  pgTable,
  uuid,
  integer,
  time,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { coreUsers } from "@gasshapp-core/db";
import { syncroUserTags } from "./user-tags.js";

export const syncroActiveHours = pgTable(
  "syncro_active_hours",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => coreUsers.id),
    userTagId: uuid("user_tag_id")
      .notNull()
      .references(() => syncroUserTags.id),
    dayOfWeek: integer("day_of_week").notNull(),
    startTime: time("start_time").notNull(),
    endTime: time("end_time").notNull(),
  },
  (t) => [
    uniqueIndex("syncro_active_hours_user_tag_day_idx").on(
      t.userId,
      t.userTagId,
      t.dayOfWeek,
    ),
  ],
);
