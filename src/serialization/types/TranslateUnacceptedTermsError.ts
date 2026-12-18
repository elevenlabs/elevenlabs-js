import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateUnacceptedTermsErrorRequest,
  translateUnacceptedTermsErrorResponse,
} from '../../api/types/TranslateUnacceptedTermsError';
import type { TranslateUnacceptedTermsErrorMessageType } from './TranslateUnacceptedTermsErrorMessageType';

export const TranslateUnacceptedTermsError: core.serialization.Schema<
  TranslateUnacceptedTermsError.Raw,
  ElevenLabs.TranslateUnacceptedTermsError
> = translateUnacceptedTermsErrorResponse as unknown as core.serialization.Schema<
  TranslateUnacceptedTermsError.Raw,
  ElevenLabs.TranslateUnacceptedTermsError
>;

export declare namespace TranslateUnacceptedTermsError {
  export interface Raw {
    message_type: TranslateUnacceptedTermsErrorMessageType.Raw;
    error: string;
  }
}
