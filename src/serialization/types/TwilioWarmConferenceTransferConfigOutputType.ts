import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { twilioWarmConferenceTransferConfigOutputType } from '../../api/types/TwilioWarmConferenceTransferConfigOutputType';

export const TwilioWarmConferenceTransferConfigOutputType: core.serialization.Schema<
  TwilioWarmConferenceTransferConfigOutputType.Raw,
  ElevenLabs.TwilioWarmConferenceTransferConfigOutputType
> = twilioWarmConferenceTransferConfigOutputType;

export declare namespace TwilioWarmConferenceTransferConfigOutputType {
  export type Raw = 'twilio_warm_conference_transfer';
}
