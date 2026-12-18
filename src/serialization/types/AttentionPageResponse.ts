import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  attentionPageResponseRequest,
  attentionPageResponseResponse,
} from '../../api/types/AttentionPageResponse';
import type { AttentionView } from './AttentionView';

export const AttentionPageResponse: core.serialization.Schema<
  AttentionPageResponse.Raw,
  ElevenLabs.AttentionPageResponse
> = attentionPageResponseResponse;

export declare namespace AttentionPageResponse {
  export interface Raw {
    attention: AttentionView.Raw[];
    next_cursor: string | null;
    has_more: boolean;
  }
}
