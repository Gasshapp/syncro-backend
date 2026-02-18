import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { syncroEvents } from "./events.js";
import { syncroShadowUsers } from "./shadow-users.js";

export const syncroGuestInvites = pgTable("syncro_guest_invites", {
  id: uuid().primaryKey().defaultRandom(),
  eventId: uuid("event_id")
    .notNull()
    .references(() => syncroEvents.id),
  shadowUserId: uuid("shadow_user_id")
    .notNull()
    .references(() => syncroShadowUsers.id),
  token: varchar({ length: 64 }).unique().notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "string" }).notNull(),
});
