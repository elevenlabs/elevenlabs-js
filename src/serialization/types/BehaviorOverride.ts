import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  behaviorOverrideRequest,
  behaviorOverrideResponse,
} from '../../api/types/BehaviorOverride';
import type { InteractionBudget } from './InteractionBudget';
import type { OutputFormat } from './OutputFormat';
import type { Verbosity } from './Verbosity';

export const BehaviorOverride: core.serialization.Schema<
  BehaviorOverride.Raw,
  ElevenLabs.BehaviorOverride
> = behaviorOverrideResponse;

export declare namespace BehaviorOverride {
  export interface Raw {
    verbosity?: Verbosity.Raw | null;
    output_format?: OutputFormat.Raw | null;
    interaction_budget?: InteractionBudget.Raw | null;
  }
}
