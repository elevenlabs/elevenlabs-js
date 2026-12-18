import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contextUsageRequest, contextUsageResponse } from '../../api/types/ContextUsage';
import type { ContextUsageContextUsageEvent } from './ContextUsageContextUsageEvent';
import type { ContextUsageType } from './ContextUsageType';

export const ContextUsage: core.serialization.Schema<ContextUsage.Raw, ElevenLabs.ContextUsage> =
  contextUsageResponse;

export declare namespace ContextUsage {
  export interface Raw {
    context_usage_event: ContextUsageContextUsageEvent.Raw;
    type?: ContextUsageType.Raw | null;
  }
}
