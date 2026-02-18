import {
  pgTable,
  uuid,
  integer,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { rsvpStatusEnum, visibilityModeEnum } from "./enums.js";
import { syncroEvents } from "./events.js";
import { coreUsers } from "@gasshapp-core/db";

export const syncroEventParticipants = pgTable(
  "syncro_event_participants",
  {
    id: uuid().primaryKey().defaultRandom(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => syncroEvents.id),
    userId: uuid("user_id")
      .notNull()
      .references(() => coreUsers.id),
    rsvpStatus: rsvpStatusEnum("rsvp_status").default("pending"),
    visibility: visibilityModeEnum().default("normal"),
    paddingTimeMinutes: integer("padding_time_minutes").default(0),
    fuzzyZoneBeforeMinutes: integer("fuzzy_zone_before_minutes").default(0),
    fuzzyZoneAfterMinutes: integer("fuzzy_zone_after_minutes").default(0),
  },
  (t) => [
    uniqueIndex("syncro_event_participants_event_user_idx").on(
      t.eventId,
      t.userId,
    ),
  ],
);
