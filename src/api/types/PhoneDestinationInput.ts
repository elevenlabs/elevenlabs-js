import * as core from '../../core';

export interface PhoneDestinationInput {
  /** Phone number, SIP URI, or the dynamic variable name that resolves to one. */
  destination: string;
}
/**
 * zurg schema for the PhoneDestinationInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneDestinationInput: core.serialization.Schema<any, PhoneDestinationInput> =
  core.serialization.object({
    destination: core.serialization.string(),
  });
export const phoneDestinationInputResponse = phoneDestinationInput;
export const phoneDestinationInputRequest = phoneDestinationInput;
