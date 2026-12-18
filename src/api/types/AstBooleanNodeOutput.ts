import * as core from '../../core';
import { AstBooleanNodeOutputType, astBooleanNodeOutputType } from './AstBooleanNodeOutputType';

export interface AstBooleanNodeOutput {
  type: 'boolean_literal';
  /** Value of this literal. */
  value: boolean;
}
/**
 * zurg schema for the AstBooleanNodeOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astBooleanNodeOutput: core.serialization.Schema<any, AstBooleanNodeOutput> =
  core.serialization.object({
    value: core.serialization.boolean(),
  }) as unknown as core.serialization.Schema<any, AstBooleanNodeOutput>;
export const astBooleanNodeOutputResponse = astBooleanNodeOutput;
export const astBooleanNodeOutputRequest = astBooleanNodeOutput;
