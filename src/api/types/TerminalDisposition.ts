import * as core from '../../core';

export const TerminalDisposition = {
  CampaignEnded: 'campaign_ended',
  Removed: 'removed',
  DoNotCall: 'do_not_call',
  Completed: 'completed',
  Cancelled: 'cancelled',
  Suppressed: 'suppressed',
  AttemptCeilingReached: 'attempt_ceiling_reached',
  CallbackCeilingReached: 'callback_ceiling_reached',
  RedirectCeilingReached: 'redirect_ceiling_reached',
  PermissionNotGranted: 'permission_not_granted',
  PermissionDeclined: 'permission_declined',
  PermissionRequestBlocked: 'permission_request_blocked',
  PermissionExpired: 'permission_expired',
  CallbackTimeInvalid: 'callback_time_invalid',
  RedirectNumberInvalid: 'redirect_number_invalid',
  CouldntProcess: 'couldnt_process',
} as const;

export type TerminalDisposition = (typeof TerminalDisposition)[keyof typeof TerminalDisposition];

export const terminalDisposition: core.serialization.Schema<any, TerminalDisposition> =
  core.serialization.enum_([
    'campaign_ended',
    'removed',
    'do_not_call',
    'completed',
    'cancelled',
    'suppressed',
    'attempt_ceiling_reached',
    'callback_ceiling_reached',
    'redirect_ceiling_reached',
    'permission_not_granted',
    'permission_declined',
    'permission_request_blocked',
    'permission_expired',
    'callback_time_invalid',
    'redirect_number_invalid',
    'couldnt_process',
  ]);
