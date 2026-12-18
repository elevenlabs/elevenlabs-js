import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contextualUpdateInputItemType } from '../../api/types/ContextualUpdateInputItemType';

export const ContextualUpdateInputItemType: core.serialization.Schema<
  ContextualUpdateInputItemType.Raw,
  ElevenLabs.ContextualUpdateInputItemType
> = contextualUpdateInputItemType;

export declare namespace ContextualUpdateInputItemType {
  export type Raw = 'contextual_update';
}
