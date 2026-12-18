import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { attentionStatus } from '../../api/types/AttentionStatus';

export const AttentionStatus: core.serialization.Schema<
  AttentionStatus.Raw,
  ElevenLabs.AttentionStatus
> = attentionStatus;

export declare namespace AttentionStatus {
  export type Raw = 'open' | 'resolved' | 'retrying';
}
