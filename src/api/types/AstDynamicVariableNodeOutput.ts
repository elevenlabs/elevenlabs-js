import * as core from '../../core';
import {
  AstDynamicVariableNodeOutputType,
  astDynamicVariableNodeOutputType,
} from './AstDynamicVariableNodeOutputType';

export interface AstDynamicVariableNodeOutput {
  type: 'dynamic_variable';
  /** The name of the dynamic variable. */
  name: string;
}
/**
 * zurg schema for the AstDynamicVariableNodeOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astDynamicVariableNodeOutput: core.serialization.Schema<
  any,
  AstDynamicVariableNodeOutput
> = core.serialization.object({
  name: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, AstDynamicVariableNodeOutput>;
export const astDynamicVariableNodeOutputResponse = astDynamicVariableNodeOutput;
export const astDynamicVariableNodeOutputRequest = astDynamicVariableNodeOutput;
