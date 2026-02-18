import { relations } from "drizzle-orm";

// ─── Core imports ───
import {
  coreUsers,
  coreGroups,
  coreGroupMembers,
  coreTags,
  coreContacts,
} from "@gasshapp-core/db";

// ─── Syncro imports ───
import { syncroUserSettings } from "./syncro/user-settings.js";
import { syncroGroupSettings } from "./syncro/group-settings.js";
import { syncroUserTags } from "./syncro/user-tags.js";
import { syncroEvents } from "./syncro/events.js";
import { syncroEventParticipants } from "./syncro/event-participants.js";
import { syncroContactPermissions } from "./syncro/contact-permissions.js";
import { syncroVisibilityOverrides } from "./syncro/visibility-overrides.js";
import { syncroShadowUsers } from "./syncro/shadow-users.js";
import { syncroGuestInvites } from "./syncro/guest-invites.js";
import { syncroNotifications } from "./syncro/notifications.js";
import { syncroActiveHours } from "./syncro/active-hours.js";

// ═══════════════════════════════════════════
// CORE RELATIONS
// ═══════════════════════════════════════════

export const coreUsersRelations = relations(coreUsers, ({ one, many }) => ({
  // 1-to-1 syncro extension
  settings: one(syncroUserSettings),
  // Core relations
  createdGroups: many(coreGroups),
  groupMemberships: many(coreGroupMembers),
  contactsOwned: many(coreContacts, { relationName: "owner" }),
  contactsOf: many(coreContacts, { relationName: "target" }),
  // Syncro relations
  userTags: many(syncroUserTags),
  createdEvents: many(syncroEvents),
  eventParticipations: many(syncroEventParticipants),
  contactPermissions: many(syncroContactPermissions),
  notifications: many(syncroNotifications),
  activeHours: many(syncroActiveHours),
}));

export const coreGroupsRelations = relations(coreGroups, ({ one, many }) => ({
  creator: one(coreUsers, {
    fields: [coreGroups.creatorId],
    references: [coreUsers.id],
  }),
  parentGroup: one(coreGroups, {
    fields: [coreGroups.parentGroupId],
    references: [coreGroups.id],
    relationName: "parentChild",
  }),
  childGroups: many(coreGroups, { relationName: "parentChild" }),
  // 1-to-1 syncro extension
  settings: one(syncroGroupSettings),
  // Core relations
  members: many(coreGroupMembers),
  // Syncro relations
  events: many(syncroEvents),
}));

export const coreGroupMembersRelations = relations(
  coreGroupMembers,
  ({ one }) => ({
    group: one(coreGroups, {
      fields: [coreGroupMembers.groupId],
      references: [coreGroups.id],
    }),
    user: one(coreUsers, {
      fields: [coreGroupMembers.userId],
      references: [coreUsers.id],
    }),
  }),
);

export const coreTagsRelations = relations(coreTags, ({ many }) => ({
  userTags: many(syncroUserTags),
}));

export const coreContactsRelations = relations(
  coreContacts,
  ({ one, many }) => ({
    owner: one(coreUsers, {
      fields: [coreContacts.userId],
      references: [coreUsers.id],
      relationName: "owner",
    }),
    contactUser: one(coreUsers, {
      fields: [coreContacts.contactUserId],
      references: [coreUsers.id],
      relationName: "target",
    }),
    permissions: many(syncroContactPermissions),
  }),
);

// ═══════════════════════════════════════════
// SYNCRO RELATIONS
// ═══════════════════════════════════════════

export const syncroUserSettingsRelations = relations(
  syncroUserSettings,
  ({ one }) => ({
    user: one(coreUsers, {
      fields: [syncroUserSettings.userId],
      references: [coreUsers.id],
    }),
  }),
);

export const syncroGroupSettingsRelations = relations(
  syncroGroupSettings,
  ({ one }) => ({
    group: one(coreGroups, {
      fields: [syncroGroupSettings.groupId],
      references: [coreGroups.id],
    }),
  }),
);

export const syncroUserTagsRelations = relations(
  syncroUserTags,
  ({ one, many }) => ({
    user: one(coreUsers, {
      fields: [syncroUserTags.userId],
      references: [coreUsers.id],
    }),
    tag: one(coreTags, {
      fields: [syncroUserTags.tagId],
      references: [coreTags.id],
    }),
    contactPermissions: many(syncroContactPermissions),
    activeHours: many(syncroActiveHours),
  }),
);

export const syncroEventsRelations = relations(
  syncroEvents,
  ({ one, many }) => ({
    creator: one(coreUsers, {
      fields: [syncroEvents.creatorUserId],
      references: [coreUsers.id],
    }),
    group: one(coreGroups, {
      fields: [syncroEvents.groupId],
      references: [coreGroups.id],
    }),
    participants: many(syncroEventParticipants),
    visibilityOverrides: many(syncroVisibilityOverrides),
    guestInvites: many(syncroGuestInvites),
  }),
);

export const syncroEventParticipantsRelations = relations(
  syncroEventParticipants,
  ({ one }) => ({
    event: one(syncroEvents, {
      fields: [syncroEventParticipants.eventId],
      references: [syncroEvents.id],
    }),
    user: one(coreUsers, {
      fields: [syncroEventParticipants.userId],
      references: [coreUsers.id],
    }),
  }),
);

export const syncroContactPermissionsRelations = relations(
  syncroContactPermissions,
  ({ one }) => ({
    user: one(coreUsers, {
      fields: [syncroContactPermissions.userId],
      references: [coreUsers.id],
    }),
    contact: one(coreContacts, {
      fields: [syncroContactPermissions.contactId],
      references: [coreContacts.id],
    }),
    userTag: one(syncroUserTags, {
      fields: [syncroContactPermissions.userTagId],
      references: [syncroUserTags.id],
    }),
  }),
);

export const syncroVisibilityOverridesRelations = relations(
  syncroVisibilityOverrides,
  ({ one }) => ({
    event: one(syncroEvents, {
      fields: [syncroVisibilityOverrides.eventId],
      references: [syncroEvents.id],
    }),
    targetUser: one(coreUsers, {
      fields: [syncroVisibilityOverrides.targetUserId],
      references: [coreUsers.id],
    }),
    targetGroup: one(coreGroups, {
      fields: [syncroVisibilityOverrides.targetGroupId],
      references: [coreGroups.id],
    }),
  }),
);

export const syncroShadowUsersRelations = relations(
  syncroShadowUsers,
  ({ many }) => ({
    guestInvites: many(syncroGuestInvites),
  }),
);

export const syncroGuestInvitesRelations = relations(
  syncroGuestInvites,
  ({ one }) => ({
    event: one(syncroEvents, {
      fields: [syncroGuestInvites.eventId],
      references: [syncroEvents.id],
    }),
    shadowUser: one(syncroShadowUsers, {
      fields: [syncroGuestInvites.shadowUserId],
      references: [syncroShadowUsers.id],
    }),
  }),
);

export const syncroNotificationsRelations = relations(
  syncroNotifications,
  ({ one }) => ({
    user: one(coreUsers, {
      fields: [syncroNotifications.userId],
      references: [coreUsers.id],
    }),
  }),
);

export const syncroActiveHoursRelations = relations(
  syncroActiveHours,
  ({ one }) => ({
    user: one(coreUsers, {
      fields: [syncroActiveHours.userId],
      references: [coreUsers.id],
    }),
    userTag: one(syncroUserTags, {
      fields: [syncroActiveHours.userTagId],
      references: [syncroUserTags.id],
    }),
  }),
);
