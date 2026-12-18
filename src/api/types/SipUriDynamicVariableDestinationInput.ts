import * as core from '../../core';

export interface SipUriDynamicVariableDestinationInput {
  /** Phone number, SIP URI, or the dynamic variable name that resolves to one. */
  destination: string;
}
/**
 * zurg schema for the SipUriDynamicVariableDestinationInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipUriDynamicVariableDestinationInput: core.serialization.Schema<
  any,
  SipUriDynamicVariableDestinationInput
> = core.serialization.object({
  destination: core.serialization.string(),
});
export const sipUriDynamicVariableDestinationInputResponse = sipUriDynamicVariableDestinationInput;
export const sipUriDynamicVariableDestinationInputRequest = sipUriDynamicVariableDestinationInput;
