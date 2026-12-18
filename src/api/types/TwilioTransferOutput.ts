import * as core from '../../core';
import { TwilioTransferOutputType, twilioTransferOutputType } from './TwilioTransferOutputType';
import {
  TwilioTransferOutputConfig,
  twilioTransferOutputConfig,
} from './TwilioTransferOutputConfig';

export interface TwilioTransferOutput {
  type: 'twilio';
  config: TwilioTransferOutputConfig;
}
/**
 * zurg schema for the TwilioTransferOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioTransferOutput: core.serialization.Schema<any, TwilioTransferOutput> =
  core.serialization.object({
    config: core.serialization.lazy(() => twilioTransferOutputConfig),
  }) as unknown as core.serialization.Schema<any, TwilioTransferOutput>;
export const twilioTransferOutputResponse = twilioTransferOutput;
export const twilioTransferOutputRequest = twilioTransferOutput;
