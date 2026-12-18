import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { terminalDisposition } from '../../api/types/TerminalDisposition';

export const TerminalDisposition: core.serialization.Schema<
  TerminalDisposition.Raw,
  ElevenLabs.TerminalDisposition
> = terminalDisposition;

export declare namespace TerminalDisposition {
  export type Raw =
    | 'campaign_ended'
    | 'removed'
    | 'do_not_call'
    | 'completed'
    | 'cancelled'
    | 'suppressed'
    | 'attempt_ceiling_reached'
    | 'callback_ceiling_reached'
    | 'redirect_ceiling_reached'
    | 'permission_not_granted'
    | 'permission_declined'
    | 'permission_request_blocked'
    | 'permission_expired'
    | 'callback_time_invalid'
    | 'redirect_number_invalid'
    | 'couldnt_process';
}
