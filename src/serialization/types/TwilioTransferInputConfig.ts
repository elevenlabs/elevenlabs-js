import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioTransferInputConfigRequest,
  twilioTransferInputConfigResponse,
} from '../../api/types/TwilioTransferInputConfig';
import type { TwilioColdBlindTransferConfigInput as _TwilioColdBlindTransferConfigInput } from './TwilioColdBlindTransferConfigInput';
import type { TwilioWarmConferenceTransferConfigInput as _TwilioWarmConferenceTransferConfigInput } from './TwilioWarmConferenceTransferConfigInput';

export const TwilioTransferInputConfig: core.serialization.Schema<
  TwilioTransferInputConfig.Raw,
  ElevenLabs.TwilioTransferInputConfig
> = twilioTransferInputConfigResponse;

export declare namespace TwilioTransferInputConfig {
  export type Raw =
    | TwilioTransferInputConfig.TwilioWarmConferenceTransfer
    | TwilioTransferInputConfig.TwilioColdBlindTransfer;

  export interface TwilioWarmConferenceTransfer
    extends _TwilioWarmConferenceTransferConfigInput.Raw {
    type: 'twilio_warm_conference_transfer';
  }
  export interface TwilioColdBlindTransfer extends _TwilioColdBlindTransferConfigInput.Raw {
    type: 'twilio_cold_blind_transfer';
  }
}
