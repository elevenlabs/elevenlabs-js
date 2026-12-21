import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contextUsageClientEventDataRequest,
  contextUsageClientEventDataResponse,
} from '../../api/types/ContextUsageClientEventData';

export const ContextUsageClientEventData: core.serialization.Schema<
  ContextUsageClientEventData.Raw,
  ElevenLabs.ContextUsageClientEventData
> = contextUsageClientEventDataResponse;

export declare namespace ContextUsageClientEventData {
  export interface Raw {
    event_id: number;
    model: string;
    context_tokens: number;
    context_limit_tokens: number;
  }
}
