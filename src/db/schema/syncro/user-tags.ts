import {
  pgTable,
  uuid,
  varchar,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { trustLevelEnum } from "./enums.js";
import { coreUsers, coreTags } from "@gasshapp-core/db";

export const syncroUserTags = pgTable(
  "syncro_user_tags",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => coreUsers.id),
    tagId: uuid("tag_id")
      .notNull()
      .references(() => coreTags.id),
    color: varchar({ length: 7 }).default("#6366F1"),
    icon: varchar({ length: 50 }),
    defaultTrustLevel: trustLevelEnum("default_trust_level").default("low"),
  },
  (t) => [uniqueIndex("syncro_user_tags_user_tag_idx").on(t.userId, t.tagId)],
);
