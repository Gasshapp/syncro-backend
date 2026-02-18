import { pgTable, uuid, uniqueIndex } from "drizzle-orm/pg-core";
import { trustLevelEnum, detailLevelEnum } from "./enums.js";
import { syncroEvents } from "./events.js";
import { coreUsers, coreGroups } from "@gasshapp-core/db";

export const syncroVisibilityOverrides = pgTable(
  "syncro_visibility_overrides",
  {
    id: uuid().primaryKey().defaultRandom(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => syncroEvents.id),
    targetUserId: uuid("target_user_id").references(() => coreUsers.id),
    targetGroupId: uuid("target_group_id").references(() => coreGroups.id),
    grantedTrustLevel: trustLevelEnum("granted_trust_level").default("full"),
    detailLevel: detailLevelEnum("detail_level").default("title_only"),
  },
  (t) => [
    uniqueIndex("syncro_vis_overrides_event_user_group_idx").on(
      t.eventId,
      t.targetUserId,
      t.targetGroupId,
    ),
  ],
);
