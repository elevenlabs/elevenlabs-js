import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateUnacceptedTermsErrorMessageType } from '../../api/types/TranslateUnacceptedTermsErrorMessageType';

export const TranslateUnacceptedTermsErrorMessageType: core.serialization.Schema<
  TranslateUnacceptedTermsErrorMessageType.Raw,
  ElevenLabs.TranslateUnacceptedTermsErrorMessageType
> = translateUnacceptedTermsErrorMessageType;

export declare namespace TranslateUnacceptedTermsErrorMessageType {
  export type Raw = 'unaccepted_terms';
}
