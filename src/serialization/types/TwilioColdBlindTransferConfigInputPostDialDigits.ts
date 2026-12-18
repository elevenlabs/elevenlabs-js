import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioColdBlindTransferConfigInputPostDialDigitsRequest,
  twilioColdBlindTransferConfigInputPostDialDigitsResponse,
} from '../../api/types/TwilioColdBlindTransferConfigInputPostDialDigits';
import type { PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable } from './PostDialDigitsDynamicVariable';
import type { PostDialDigitsStatic as _PostDialDigitsStatic } from './PostDialDigitsStatic';

export const TwilioColdBlindTransferConfigInputPostDialDigits: core.serialization.Schema<
  TwilioColdBlindTransferConfigInputPostDialDigits.Raw,
  ElevenLabs.TwilioColdBlindTransferConfigInputPostDialDigits
> = twilioColdBlindTransferConfigInputPostDialDigitsResponse;

export declare namespace TwilioColdBlindTransferConfigInputPostDialDigits {
  export type Raw =
    | TwilioColdBlindTransferConfigInputPostDialDigits.Static
    | TwilioColdBlindTransferConfigInputPostDialDigits.Dynamic;

  export interface Static extends _PostDialDigitsStatic.Raw {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable.Raw {
    type: 'dynamic';
  }
}
