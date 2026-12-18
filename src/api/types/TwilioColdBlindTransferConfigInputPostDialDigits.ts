import * as core from '../../core';
import {
  PostDialDigitsStatic as _PostDialDigitsStatic,
  postDialDigitsStatic,
} from './PostDialDigitsStatic';
import {
  PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable,
  postDialDigitsDynamicVariable,
} from './PostDialDigitsDynamicVariable';

export type TwilioColdBlindTransferConfigInputPostDialDigits =
  | TwilioColdBlindTransferConfigInputPostDialDigits.Static
  | TwilioColdBlindTransferConfigInputPostDialDigits.Dynamic;

export namespace TwilioColdBlindTransferConfigInputPostDialDigits {
  export interface Static extends _PostDialDigitsStatic {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable {
    type: 'dynamic';
  }
}

export const twilioColdBlindTransferConfigInputPostDialDigits: core.serialization.Schema<
  any,
  TwilioColdBlindTransferConfigInputPostDialDigits
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  static: core.serialization.lazyObject(
    () => postDialDigitsStatic as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic: core.serialization.lazyObject(
    () => postDialDigitsDynamicVariable as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const twilioColdBlindTransferConfigInputPostDialDigitsResponse =
  twilioColdBlindTransferConfigInputPostDialDigits;
export const twilioColdBlindTransferConfigInputPostDialDigitsRequest =
  twilioColdBlindTransferConfigInputPostDialDigits;
