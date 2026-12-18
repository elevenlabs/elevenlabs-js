import * as core from '../../core';

export interface SipUriDestinationInput {
  /** Phone number, SIP URI, or the dynamic variable name that resolves to one. */
  destination: string;
}
/**
 * zurg schema for the SipUriDestinationInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipUriDestinationInput: core.serialization.Schema<any, SipUriDestinationInput> =
  core.serialization.object({
    destination: core.serialization.string(),
  });
export const sipUriDestinationInputResponse = sipUriDestinationInput;
export const sipUriDestinationInputRequest = sipUriDestinationInput;
