import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contextualUpdatePlacement } from '../../api/types/ContextualUpdatePlacement';

export const ContextualUpdatePlacement: core.serialization.Schema<
  ContextualUpdatePlacement.Raw,
  ElevenLabs.ContextualUpdatePlacement
> = contextualUpdatePlacement;

export declare namespace ContextualUpdatePlacement {
  export type Raw = 'in_place' | 'end';
}
