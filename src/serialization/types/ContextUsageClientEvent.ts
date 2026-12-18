import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contextUsageClientEventRequest,
  contextUsageClientEventResponse,
} from '../../api/types/ContextUsageClientEvent';
import type { ContextUsageClientEventData } from './ContextUsageClientEventData';

export const ContextUsageClientEvent: core.serialization.Schema<
  ContextUsageClientEvent.Raw,
  ElevenLabs.ContextUsageClientEvent
> = contextUsageClientEventResponse;

export declare namespace ContextUsageClientEvent {
  export interface Raw {
    context_usage_event: ContextUsageClientEventData.Raw;
  }
}
