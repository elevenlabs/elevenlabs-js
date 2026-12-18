import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolTypeFilter } from '../../api/types/ToolTypeFilter';

export const ToolTypeFilter: core.serialization.Schema<
  ToolTypeFilter.Raw,
  ElevenLabs.ToolTypeFilter
> = toolTypeFilter;

export declare namespace ToolTypeFilter {
  export type Raw = 'webhook' | 'client' | 'api_integration_webhook';
}
