import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioWarmConferenceTransferConfigOutputPostDialDigitsRequest,
  twilioWarmConferenceTransferConfigOutputPostDialDigitsResponse,
} from '../../api/types/TwilioWarmConferenceTransferConfigOutputPostDialDigits';
import type { PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable } from './PostDialDigitsDynamicVariable';
import type { PostDialDigitsStatic as _PostDialDigitsStatic } from './PostDialDigitsStatic';

export const TwilioWarmConferenceTransferConfigOutputPostDialDigits: core.serialization.Schema<
  TwilioWarmConferenceTransferConfigOutputPostDialDigits.Raw,
  ElevenLabs.TwilioWarmConferenceTransferConfigOutputPostDialDigits
> = twilioWarmConferenceTransferConfigOutputPostDialDigitsResponse;

export declare namespace TwilioWarmConferenceTransferConfigOutputPostDialDigits {
  export type Raw =
    | TwilioWarmConferenceTransferConfigOutputPostDialDigits.Static
    | TwilioWarmConferenceTransferConfigOutputPostDialDigits.Dynamic;

  export interface Static extends _PostDialDigitsStatic.Raw {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable.Raw {
    type: 'dynamic';
  }
}
