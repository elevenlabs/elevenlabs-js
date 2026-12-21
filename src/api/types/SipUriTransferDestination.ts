import * as core from '../../core';

export interface SipUriTransferDestination {
  sipUri: string;
}
/**
 * zurg schema for the SipUriTransferDestination model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipUriTransferDestination: core.serialization.Schema<any, SipUriTransferDestination> =
  core.serialization.object({
    sipUri: core.serialization.property('sip_uri', core.serialization.string()),
  });
export const sipUriTransferDestinationResponse = sipUriTransferDestination;
export const sipUriTransferDestinationRequest = sipUriTransferDestination;
