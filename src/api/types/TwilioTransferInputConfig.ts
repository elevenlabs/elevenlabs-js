import * as core from '../../core';
import {
  TwilioWarmConferenceTransferConfigInput as _TwilioWarmConferenceTransferConfigInput,
  twilioWarmConferenceTransferConfigInput,
} from './TwilioWarmConferenceTransferConfigInput';
import {
  TwilioColdBlindTransferConfigInput as _TwilioColdBlindTransferConfigInput,
  twilioColdBlindTransferConfigInput,
} from './TwilioColdBlindTransferConfigInput';

export type TwilioTransferInputConfig =
  | TwilioTransferInputConfig.TwilioWarmConferenceTransfer
  | TwilioTransferInputConfig.TwilioColdBlindTransfer;

export namespace TwilioTransferInputConfig {
  export interface TwilioWarmConferenceTransfer extends _TwilioWarmConferenceTransferConfigInput {
    type: 'twilio_warm_conference_transfer';
  }
  export interface TwilioColdBlindTransfer extends _TwilioColdBlindTransferConfigInput {
    type: 'twilio_cold_blind_transfer';
  }
}

export const twilioTransferInputConfig: core.serialization.Schema<any, TwilioTransferInputConfig> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    twilio_warm_conference_transfer: core.serialization.lazyObject(
      () =>
        twilioWarmConferenceTransferConfigInput as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    twilio_cold_blind_transfer: core.serialization.lazyObject(
      () =>
        twilioColdBlindTransferConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const twilioTransferInputConfigResponse = twilioTransferInputConfig;
export const twilioTransferInputConfigRequest = twilioTransferInputConfig;
