import * as core from '../../core';
import { TwilioTransferInputConfig, twilioTransferInputConfig } from './TwilioTransferInputConfig';

export interface TwilioTransferInput {
  config: TwilioTransferInputConfig;
}
/**
 * zurg schema for the TwilioTransferInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioTransferInput: core.serialization.Schema<any, TwilioTransferInput> =
  core.serialization.object({
    config: core.serialization.lazy(() => twilioTransferInputConfig),
  });
export const twilioTransferInputResponse = twilioTransferInput;
export const twilioTransferInputRequest = twilioTransferInput;
