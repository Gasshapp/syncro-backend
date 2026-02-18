import {
  pgTable,
  uuid,
  boolean,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { trustLevelEnum } from "./enums.js";
import { coreUsers, coreContacts } from "@gasshapp-core/db";
import { syncroUserTags } from "./user-tags.js";

export const syncroContactPermissions = pgTable(
  "syncro_contact_permissions",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => coreUsers.id),
    contactId: uuid("contact_id")
      .notNull()
      .references(() => coreContacts.id),
    userTagId: uuid("user_tag_id").references(() => syncroUserTags.id),
    trustLevel: trustLevelEnum("trust_level").default("low"),
    canSeeTitle: boolean("can_see_title").notNull().default(false),
    canSeeLocation: boolean("can_see_location").notNull().default(false),
    canSeeDescription: boolean("can_see_description").notNull().default(false),
  },
  (t) => [
    uniqueIndex("syncro_contact_perms_user_contact_tag_idx").on(
      t.userId,
      t.contactId,
      t.userTagId,
    ),
  ],
);
