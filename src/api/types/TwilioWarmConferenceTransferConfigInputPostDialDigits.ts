import * as core from '../../core';
import {
  PostDialDigitsStatic as _PostDialDigitsStatic,
  postDialDigitsStatic,
} from './PostDialDigitsStatic';
import {
  PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable,
  postDialDigitsDynamicVariable,
} from './PostDialDigitsDynamicVariable';

export type TwilioWarmConferenceTransferConfigInputPostDialDigits =
  | TwilioWarmConferenceTransferConfigInputPostDialDigits.Static
  | TwilioWarmConferenceTransferConfigInputPostDialDigits.Dynamic;

export namespace TwilioWarmConferenceTransferConfigInputPostDialDigits {
  export interface Static extends _PostDialDigitsStatic {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable {
    type: 'dynamic';
  }
}

export const twilioWarmConferenceTransferConfigInputPostDialDigits: core.serialization.Schema<
  any,
  TwilioWarmConferenceTransferConfigInputPostDialDigits
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  static: core.serialization.lazyObject(
    () => postDialDigitsStatic as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic: core.serialization.lazyObject(
    () => postDialDigitsDynamicVariable as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const twilioWarmConferenceTransferConfigInputPostDialDigitsResponse =
  twilioWarmConferenceTransferConfigInputPostDialDigits;
export const twilioWarmConferenceTransferConfigInputPostDialDigitsRequest =
  twilioWarmConferenceTransferConfigInputPostDialDigits;
