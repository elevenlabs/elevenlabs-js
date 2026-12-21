import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioTransferOutputConfigRequest,
  twilioTransferOutputConfigResponse,
} from '../../api/types/TwilioTransferOutputConfig';
import type { TwilioColdBlindTransferConfigOutput as _TwilioColdBlindTransferConfigOutput } from './TwilioColdBlindTransferConfigOutput';
import type { TwilioWarmConferenceTransferConfigOutput as _TwilioWarmConferenceTransferConfigOutput } from './TwilioWarmConferenceTransferConfigOutput';

export const TwilioTransferOutputConfig: core.serialization.Schema<
  TwilioTransferOutputConfig.Raw,
  ElevenLabs.TwilioTransferOutputConfig
> = twilioTransferOutputConfigResponse;

export declare namespace TwilioTransferOutputConfig {
  export type Raw =
    | TwilioTransferOutputConfig.TwilioWarmConferenceTransfer
    | TwilioTransferOutputConfig.TwilioColdBlindTransfer;

  export interface TwilioWarmConferenceTransfer
    extends _TwilioWarmConferenceTransferConfigOutput.Raw {
    type: 'twilio_warm_conference_transfer';
  }
  export interface TwilioColdBlindTransfer extends _TwilioColdBlindTransferConfigOutput.Raw {
    type: 'twilio_cold_blind_transfer';
  }
}
