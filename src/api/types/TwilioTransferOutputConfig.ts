import * as core from '../../core';
import {
  TwilioWarmConferenceTransferConfigOutput as _TwilioWarmConferenceTransferConfigOutput,
  twilioWarmConferenceTransferConfigOutput,
} from './TwilioWarmConferenceTransferConfigOutput';
import {
  TwilioColdBlindTransferConfigOutput as _TwilioColdBlindTransferConfigOutput,
  twilioColdBlindTransferConfigOutput,
} from './TwilioColdBlindTransferConfigOutput';

export type TwilioTransferOutputConfig =
  | TwilioTransferOutputConfig.TwilioWarmConferenceTransfer
  | TwilioTransferOutputConfig.TwilioColdBlindTransfer;

export namespace TwilioTransferOutputConfig {
  export interface TwilioWarmConferenceTransfer extends _TwilioWarmConferenceTransferConfigOutput {
    type: 'twilio_warm_conference_transfer';
  }
  export interface TwilioColdBlindTransfer extends _TwilioColdBlindTransferConfigOutput {
    type: 'twilio_cold_blind_transfer';
  }
}

export const twilioTransferOutputConfig: core.serialization.Schema<
  any,
  TwilioTransferOutputConfig
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  twilio_warm_conference_transfer: core.serialization.lazyObject(
    () =>
      twilioWarmConferenceTransferConfigOutput as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  twilio_cold_blind_transfer: core.serialization.lazyObject(
    () =>
      twilioColdBlindTransferConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const twilioTransferOutputConfigResponse = twilioTransferOutputConfig;
export const twilioTransferOutputConfigRequest = twilioTransferOutputConfig;
