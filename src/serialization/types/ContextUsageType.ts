import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contextUsageType } from '../../api/types/ContextUsageType';

export const ContextUsageType: core.serialization.Schema<
  ContextUsageType.Raw,
  ElevenLabs.ContextUsageType
> = contextUsageType;

export declare namespace ContextUsageType {
  export type Raw = 'context_usage';
}
