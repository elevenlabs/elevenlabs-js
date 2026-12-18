import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { interactionBudget } from '../../api/types/InteractionBudget';

export const InteractionBudget: core.serialization.Schema<
  InteractionBudget.Raw,
  ElevenLabs.InteractionBudget
> = interactionBudget;

export declare namespace InteractionBudget {
  export type Raw = 'realtime' | '5_minutes' | '10_minutes' | '1_hour';
}
