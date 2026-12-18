import * as core from '../../core';
import { FinalOutputMultiIsFinal, finalOutputMultiIsFinal } from './FinalOutputMultiIsFinal';

export interface FinalOutputMulti {
  /** Indicates the generation is complete. When true, audio is null. */
  isFinal?: FinalOutputMultiIsFinal;
  contextId?: string;
}
/**
 * zurg schema for the FinalOutputMulti model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const finalOutputMulti: core.serialization.Schema<any, FinalOutputMulti> =
  core.serialization.object({
    isFinal: core.serialization.property(
      'is_final',
      core.serialization.lazy(() => finalOutputMultiIsFinal).optional(),
    ),
    contextId: core.serialization.property('context_id', core.serialization.string().optional()),
  });
export const finalOutputMultiResponse = finalOutputMulti;
export const finalOutputMultiRequest = finalOutputMulti;
