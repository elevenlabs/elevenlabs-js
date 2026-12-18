import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioColdBlindTransferConfigOutputPostDialDigitsRequest,
  twilioColdBlindTransferConfigOutputPostDialDigitsResponse,
} from '../../api/types/TwilioColdBlindTransferConfigOutputPostDialDigits';
import type { PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable } from './PostDialDigitsDynamicVariable';
import type { PostDialDigitsStatic as _PostDialDigitsStatic } from './PostDialDigitsStatic';

export const TwilioColdBlindTransferConfigOutputPostDialDigits: core.serialization.Schema<
  TwilioColdBlindTransferConfigOutputPostDialDigits.Raw,
  ElevenLabs.TwilioColdBlindTransferConfigOutputPostDialDigits
> = twilioColdBlindTransferConfigOutputPostDialDigitsResponse;

export declare namespace TwilioColdBlindTransferConfigOutputPostDialDigits {
  export type Raw =
    | TwilioColdBlindTransferConfigOutputPostDialDigits.Static
    | TwilioColdBlindTransferConfigOutputPostDialDigits.Dynamic;

  export interface Static extends _PostDialDigitsStatic.Raw {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable.Raw {
    type: 'dynamic';
  }
}
