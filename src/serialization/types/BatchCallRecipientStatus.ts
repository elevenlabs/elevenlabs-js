import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { batchCallRecipientStatus } from '../../api/types/BatchCallRecipientStatus';

export const BatchCallRecipientStatus: core.serialization.Schema<
  BatchCallRecipientStatus.Raw,
  ElevenLabs.BatchCallRecipientStatus
> = batchCallRecipientStatus;

export declare namespace BatchCallRecipientStatus {
  export type Raw =
    | 'pending'
    | 'dispatched'
    | 'initiated'
    | 'in_progress'
    | 'completed'
    | 'failed'
    | 'cancelled'
    | 'voicemail';
}
