import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioWarmConferenceTransferConfigInputPostDialDigitsRequest,
  twilioWarmConferenceTransferConfigInputPostDialDigitsResponse,
} from '../../api/types/TwilioWarmConferenceTransferConfigInputPostDialDigits';
import type { PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable } from './PostDialDigitsDynamicVariable';
import type { PostDialDigitsStatic as _PostDialDigitsStatic } from './PostDialDigitsStatic';

export const TwilioWarmConferenceTransferConfigInputPostDialDigits: core.serialization.Schema<
  TwilioWarmConferenceTransferConfigInputPostDialDigits.Raw,
  ElevenLabs.TwilioWarmConferenceTransferConfigInputPostDialDigits
> = twilioWarmConferenceTransferConfigInputPostDialDigitsResponse;

export declare namespace TwilioWarmConferenceTransferConfigInputPostDialDigits {
  export type Raw =
    | TwilioWarmConferenceTransferConfigInputPostDialDigits.Static
    | TwilioWarmConferenceTransferConfigInputPostDialDigits.Dynamic;

  export interface Static extends _PostDialDigitsStatic.Raw {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable.Raw {
    type: 'dynamic';
  }
}
