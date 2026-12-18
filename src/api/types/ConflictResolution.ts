import * as core from '../../core';
import { ConflictResolutionChoice, conflictResolutionChoice } from './ConflictResolutionChoice';

export interface ConflictResolution {
  /** `id` of the conflict this resolves, as the merge or rebase preview reported it. */
  conflictId: string;
  choice: ConflictResolutionChoice;
  /** Text to keep when `choice` is `custom`, or for a procedure conflict the id of the procedure version to pin. Only conflicts with `accepts_custom_value` take one. */
  customValue?: string;
}
/**
 * zurg schema for the ConflictResolution model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conflictResolution: core.serialization.Schema<any, ConflictResolution> =
  core.serialization.object({
    conflictId: core.serialization.property('conflict_id', core.serialization.string()),
    choice: core.serialization.lazy(() => conflictResolutionChoice),
    customValue: core.serialization.property(
      'custom_value',
      core.serialization.string().optional(),
    ),
  });
export const conflictResolutionResponse = conflictResolution;
export const conflictResolutionRequest = conflictResolution;
