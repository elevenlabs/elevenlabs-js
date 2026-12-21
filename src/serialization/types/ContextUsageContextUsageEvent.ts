import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contextUsageContextUsageEventRequest,
  contextUsageContextUsageEventResponse,
} from '../../api/types/ContextUsageContextUsageEvent';

export const ContextUsageContextUsageEvent: core.serialization.Schema<
  ContextUsageContextUsageEvent.Raw,
  ElevenLabs.ContextUsageContextUsageEvent
> = contextUsageContextUsageEventResponse;

export declare namespace ContextUsageContextUsageEvent {
  export interface Raw {
    event_id: number;
    model: string;
    context_tokens: number;
    context_limit_tokens: number;
  }
}
