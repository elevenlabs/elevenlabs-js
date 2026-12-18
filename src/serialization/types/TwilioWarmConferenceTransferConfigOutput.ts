import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioWarmConferenceTransferConfigOutputRequest,
  twilioWarmConferenceTransferConfigOutputResponse,
} from '../../api/types/TwilioWarmConferenceTransferConfigOutput';
import type { TwilioWarmConferenceTransferConfigOutputPostDialDigits } from './TwilioWarmConferenceTransferConfigOutputPostDialDigits';
import type { TwilioWarmConferenceTransferConfigOutputTransferDestination } from './TwilioWarmConferenceTransferConfigOutputTransferDestination';
import type { TwilioWarmConferenceTransferConfigOutputType } from './TwilioWarmConferenceTransferConfigOutputType';

export const TwilioWarmConferenceTransferConfigOutput: core.serialization.Schema<
  TwilioWarmConferenceTransferConfigOutput.Raw,
  ElevenLabs.TwilioWarmConferenceTransferConfigOutput
> = twilioWarmConferenceTransferConfigOutputResponse as unknown as core.serialization.Schema<
  TwilioWarmConferenceTransferConfigOutput.Raw,
  ElevenLabs.TwilioWarmConferenceTransferConfigOutput
>;

export declare namespace TwilioWarmConferenceTransferConfigOutput {
  export interface Raw {
    transfer_destination: TwilioWarmConferenceTransferConfigOutputTransferDestination.Raw;
    post_dial_digits: TwilioWarmConferenceTransferConfigOutputPostDialDigits.Raw | null;
    type: TwilioWarmConferenceTransferConfigOutputType.Raw;
  }
}
