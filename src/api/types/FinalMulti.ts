import * as core from '../../core';
import { FinalMultiIsFinal, finalMultiIsFinal } from './FinalMultiIsFinal';

export interface FinalMulti {
  /** Marks the end of the closing flush sequence. */
  isFinal: FinalMultiIsFinal;
  /** Identifies which context this response belongs to. Only set on the multi-context endpoint; omitted (None) on the single-context endpoint. */
  contextId?: string;
}
/**
 * zurg schema for the FinalMulti model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const finalMulti: core.serialization.Schema<any, FinalMulti> = core.serialization.object({
  isFinal: core.serialization.property(
    'is_final',
    core.serialization.lazy(() => finalMultiIsFinal),
  ),
  contextId: core.serialization.property('context_id', core.serialization.string().optional()),
});
export const finalMultiResponse = finalMulti;
export const finalMultiRequest = finalMulti;
