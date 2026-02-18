import { pgTable, uuid, text, boolean } from "drizzle-orm/pg-core";
import { visibilityModeEnum } from "./enums.js";
import { coreGroups } from "@gasshapp-core/db";

// 1-to-1 extension of core_groups
export const syncroGroupSettings = pgTable("syncro_group_settings", {
  groupId: uuid("group_id")
    .primaryKey()
    .references(() => coreGroups.id),
  description: text(),
  defaultEventVisibility: visibilityModeEnum("default_event_visibility").default("normal"),
  isSiloed: boolean("is_siloed").default(false),
  isArchived: boolean("is_archived").default(false),
});
