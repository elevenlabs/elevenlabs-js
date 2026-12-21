import * as core from '../../core';

export interface PhoneDynamicVariableDestinationInput {
  /** Phone number, SIP URI, or the dynamic variable name that resolves to one. */
  destination: string;
}
/**
 * zurg schema for the PhoneDynamicVariableDestinationInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneDynamicVariableDestinationInput: core.serialization.Schema<
  any,
  PhoneDynamicVariableDestinationInput
> = core.serialization.object({
  destination: core.serialization.string(),
});
export const phoneDynamicVariableDestinationInputResponse = phoneDynamicVariableDestinationInput;
export const phoneDynamicVariableDestinationInputRequest = phoneDynamicVariableDestinationInput;
