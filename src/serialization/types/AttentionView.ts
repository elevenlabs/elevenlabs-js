import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { attentionViewRequest, attentionViewResponse } from '../../api/types/AttentionView';
import type { AttentionStatus } from './AttentionStatus';

export const AttentionView: core.serialization.Schema<AttentionView.Raw, ElevenLabs.AttentionView> =
  attentionViewResponse;

export declare namespace AttentionView {
  export interface Raw {
    attention_id: string;
    campaign_id: string;
    reason: string;
    detail: string;
    status: AttentionStatus.Raw;
    retryable: boolean;
    resolution: string | null;
    created_at_unix: number;
    updated_at_unix: number;
  }
}
