import * as core from '../../core';
import { AstNumberNodeOutputType, astNumberNodeOutputType } from './AstNumberNodeOutputType';
import { AstNumberNodeOutputValue, astNumberNodeOutputValue } from './AstNumberNodeOutputValue';

export interface AstNumberNodeOutput {
  type: 'number_literal';
  /** Value of this literal. */
  value: AstNumberNodeOutputValue;
}
/**
 * zurg schema for the AstNumberNodeOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astNumberNodeOutput: core.serialization.Schema<any, AstNumberNodeOutput> =
  core.serialization.object({
    value: core.serialization.lazy(() => astNumberNodeOutputValue),
  }) as unknown as core.serialization.Schema<any, AstNumberNodeOutput>;
export const astNumberNodeOutputResponse = astNumberNodeOutput;
export const astNumberNodeOutputRequest = astNumberNodeOutput;
