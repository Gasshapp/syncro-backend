import {
  pgTable,
  uuid,
  varchar,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const syncroShadowUsers = pgTable("syncro_shadow_users", {
  id: uuid().primaryKey().defaultRandom(),
  email: varchar({ length: 255 }).unique().notNull(),
  displayName: varchar("display_name", { length: 100 }),
  isVerified: boolean("is_verified").default(false),
  lastActiveAt: timestamp("last_active_at", { withTimezone: true, mode: "string" }).defaultNow(),
});
