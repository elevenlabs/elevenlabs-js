import * as core from '../../core';

export interface SipUriDynamicVariableTransferDestination {
  sipUri: string;
}
/**
 * zurg schema for the SipUriDynamicVariableTransferDestination model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipUriDynamicVariableTransferDestination: core.serialization.Schema<
  any,
  SipUriDynamicVariableTransferDestination
> = core.serialization.object({
  sipUri: core.serialization.property('sip_uri', core.serialization.string()),
});
export const sipUriDynamicVariableTransferDestinationResponse =
  sipUriDynamicVariableTransferDestination;
export const sipUriDynamicVariableTransferDestinationRequest =
  sipUriDynamicVariableTransferDestination;
