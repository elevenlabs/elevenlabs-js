import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contextualUpdateType } from '../../api/types/ContextualUpdateType';

export const ContextualUpdateType: core.serialization.Schema<
  ContextualUpdateType.Raw,
  ElevenLabs.ContextualUpdateType
> = contextualUpdateType;

export declare namespace ContextualUpdateType {
  export type Raw = 'contextual_update';
}
