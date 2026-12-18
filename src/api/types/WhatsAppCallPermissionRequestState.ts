import * as core from '../../core';

export const WhatsAppCallPermissionRequestState = {
  Blocked: 'blocked',
  Sent: 'sent',
  Accepted: 'accepted',
  Declined: 'declined',
} as const;

export type WhatsAppCallPermissionRequestState =
  (typeof WhatsAppCallPermissionRequestState)[keyof typeof WhatsAppCallPermissionRequestState];

export const whatsAppCallPermissionRequestState: core.serialization.Schema<
  any,
  WhatsAppCallPermissionRequestState
> = core.serialization.enum_(['blocked', 'sent', 'accepted', 'declined']);
