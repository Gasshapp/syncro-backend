import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { planEnum } from "./enums.js";
import { coreUsers } from "@gasshapp-core/db";

// 1-to-1 extension of core_users
export const syncroUserSettings = pgTable("syncro_user_settings", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => coreUsers.id),
  timezone: varchar({ length: 50 }).notNull().default("UTC"),
  plan: planEnum().notNull().default("free"),
});
