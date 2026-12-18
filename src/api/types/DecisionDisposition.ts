import * as core from '../../core';

export const DecisionDisposition = {
  Completed: 'completed',
  RetryQueued: 'retry_queued',
  CallbackQueued: 'callback_queued',
  RedirectQueued: 'redirect_queued',
  Attention: 'attention',
  Cancelled: 'cancelled',
  DoNotCall: 'do_not_call',
  Suppressed: 'suppressed',
  WindowSuspended: 'window_suspended',
  AttemptCeilingReached: 'attempt_ceiling_reached',
  CallbackCeilingReached: 'callback_ceiling_reached',
  RedirectCeilingReached: 'redirect_ceiling_reached',
  CallbackTimeInvalid: 'callback_time_invalid',
  RedirectNumberInvalid: 'redirect_number_invalid',
  CouldntProcess: 'couldnt_process',
  SuppressedDoNotCall: 'suppressed_do_not_call',
  SuppressedAfterStop: 'suppressed_after_stop',
  PermissionNotGranted: 'permission_not_granted',
  PermissionDeclined: 'permission_declined',
  PermissionRequestBlocked: 'permission_request_blocked',
  PermissionExpired: 'permission_expired',
} as const;

export type DecisionDisposition = (typeof DecisionDisposition)[keyof typeof DecisionDisposition];

export const decisionDisposition: core.serialization.Schema<any, DecisionDisposition> =
  core.serialization.enum_([
    'completed',
    'retry_queued',
    'callback_queued',
    'redirect_queued',
    'attention',
    'cancelled',
    'do_not_call',
    'suppressed',
    'window_suspended',
    'attempt_ceiling_reached',
    'callback_ceiling_reached',
    'redirect_ceiling_reached',
    'callback_time_invalid',
    'redirect_number_invalid',
    'couldnt_process',
    'suppressed_do_not_call',
    'suppressed_after_stop',
    'permission_not_granted',
    'permission_declined',
    'permission_request_blocked',
    'permission_expired',
  ]);
