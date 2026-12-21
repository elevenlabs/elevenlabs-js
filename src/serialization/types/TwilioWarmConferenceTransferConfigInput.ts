import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioWarmConferenceTransferConfigInputRequest,
  twilioWarmConferenceTransferConfigInputResponse,
} from '../../api/types/TwilioWarmConferenceTransferConfigInput';
import type { TwilioWarmConferenceTransferConfigInputPostDialDigits } from './TwilioWarmConferenceTransferConfigInputPostDialDigits';
import type { TwilioWarmConferenceTransferConfigInputTransferDestination } from './TwilioWarmConferenceTransferConfigInputTransferDestination';

export const TwilioWarmConferenceTransferConfigInput: core.serialization.Schema<
  TwilioWarmConferenceTransferConfigInput.Raw,
  ElevenLabs.TwilioWarmConferenceTransferConfigInput
> = twilioWarmConferenceTransferConfigInputResponse;

export declare namespace TwilioWarmConferenceTransferConfigInput {
  export interface Raw {
    transfer_destination: TwilioWarmConferenceTransferConfigInputTransferDestination.Raw;
    post_dial_digits?: TwilioWarmConferenceTransferConfigInputPostDialDigits.Raw | null;
  }
}
