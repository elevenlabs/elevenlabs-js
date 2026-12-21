import * as core from '../../core';
import {
  PostDialDigitsStatic as _PostDialDigitsStatic,
  postDialDigitsStatic,
} from './PostDialDigitsStatic';
import {
  PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable,
  postDialDigitsDynamicVariable,
} from './PostDialDigitsDynamicVariable';

export type TwilioWarmConferenceTransferConfigOutputPostDialDigits =
  | TwilioWarmConferenceTransferConfigOutputPostDialDigits.Static
  | TwilioWarmConferenceTransferConfigOutputPostDialDigits.Dynamic;

export namespace TwilioWarmConferenceTransferConfigOutputPostDialDigits {
  export interface Static extends _PostDialDigitsStatic {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable {
    type: 'dynamic';
  }
}

export const twilioWarmConferenceTransferConfigOutputPostDialDigits: core.serialization.Schema<
  any,
  TwilioWarmConferenceTransferConfigOutputPostDialDigits
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  static: core.serialization.lazyObject(
    () => postDialDigitsStatic as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic: core.serialization.lazyObject(
    () => postDialDigitsDynamicVariable as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const twilioWarmConferenceTransferConfigOutputPostDialDigitsResponse =
  twilioWarmConferenceTransferConfigOutputPostDialDigits;
export const twilioWarmConferenceTransferConfigOutputPostDialDigitsRequest =
  twilioWarmConferenceTransferConfigOutputPostDialDigits;
