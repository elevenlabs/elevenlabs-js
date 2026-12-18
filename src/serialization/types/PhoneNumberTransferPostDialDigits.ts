import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneNumberTransferPostDialDigitsRequest,
  phoneNumberTransferPostDialDigitsResponse,
} from '../../api/types/PhoneNumberTransferPostDialDigits';
import type { PostDialDigitsDynamicVariable as _PostDialDigitsDynamicVariable } from './PostDialDigitsDynamicVariable';
import type { PostDialDigitsStatic as _PostDialDigitsStatic } from './PostDialDigitsStatic';

export const PhoneNumberTransferPostDialDigits: core.serialization.Schema<
  PhoneNumberTransferPostDialDigits.Raw,
  ElevenLabs.PhoneNumberTransferPostDialDigits
> = phoneNumberTransferPostDialDigitsResponse;

export declare namespace PhoneNumberTransferPostDialDigits {
  export type Raw =
    | PhoneNumberTransferPostDialDigits.Static
    | PhoneNumberTransferPostDialDigits.Dynamic;

  export interface Static extends _PostDialDigitsStatic.Raw {
    type: 'static';
  }
  export interface Dynamic extends _PostDialDigitsDynamicVariable.Raw {
    type: 'dynamic';
  }
}
