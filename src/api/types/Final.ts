import * as core from '../../core';
import { FinalIsFinal, finalIsFinal } from './FinalIsFinal';

export interface Final {
  /** Marks the end of the closing flush sequence. */
  isFinal: FinalIsFinal;
}
/**
 * zurg schema for the Final model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const final: core.serialization.Schema<any, Final> = core.serialization.object({
  isFinal: core.serialization.property(
    'is_final',
    core.serialization.lazy(() => finalIsFinal),
  ),
});
export const finalResponse = final;
export const finalRequest = final;
