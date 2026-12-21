import * as core from '../../core';
import { FinalOutputIsFinal, finalOutputIsFinal } from './FinalOutputIsFinal';

export interface FinalOutput {
  /** Indicates the generation is complete. When true, audio is null. */
  isFinal?: FinalOutputIsFinal;
}
/**
 * zurg schema for the FinalOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const finalOutput: core.serialization.Schema<any, FinalOutput> = core.serialization.object({
  isFinal: core.serialization.property(
    'is_final',
    core.serialization.lazy(() => finalOutputIsFinal).optional(),
  ),
});
export const finalOutputResponse = finalOutput;
export const finalOutputRequest = finalOutput;
