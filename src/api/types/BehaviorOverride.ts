import * as core from '../../core';
import { Verbosity, verbosity } from './Verbosity';
import { OutputFormat, outputFormat } from './OutputFormat';
import { InteractionBudget, interactionBudget } from './InteractionBudget';

export interface BehaviorOverride {
  /** Verbosity override. Underlying default applies when unset. */
  verbosity?: Verbosity;
  /** Output format override. Underlying default applies when unset. */
  outputFormat?: OutputFormat;
  /** Interaction budget override. Underlying default applies when unset. */
  interactionBudget?: InteractionBudget;
}
/**
 * zurg schema for the BehaviorOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const behaviorOverride: core.serialization.Schema<any, BehaviorOverride> =
  core.serialization.object({
    verbosity: core.serialization.lazy(() => verbosity).optional(),
    outputFormat: core.serialization.property(
      'output_format',
      core.serialization.lazy(() => outputFormat).optional(),
    ),
    interactionBudget: core.serialization.property(
      'interaction_budget',
      core.serialization.lazy(() => interactionBudget).optional(),
    ),
  });
export const behaviorOverrideResponse = behaviorOverride;
export const behaviorOverrideRequest = behaviorOverride;
