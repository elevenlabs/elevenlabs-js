import * as core from '../../core';

export interface AstDynamicVariableNodeInput {
  /** The name of the dynamic variable. */
  name: string;
}
/**
 * zurg schema for the AstDynamicVariableNodeInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astDynamicVariableNodeInput: core.serialization.Schema<
  any,
  AstDynamicVariableNodeInput
> = core.serialization.object({
  name: core.serialization.string(),
});
export const astDynamicVariableNodeInputResponse = astDynamicVariableNodeInput;
export const astDynamicVariableNodeInputRequest = astDynamicVariableNodeInput;
