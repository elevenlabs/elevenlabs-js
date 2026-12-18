import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateQuotaExceededErrorMessageType } from '../../api/types/TranslateQuotaExceededErrorMessageType';

export const TranslateQuotaExceededErrorMessageType: core.serialization.Schema<
  TranslateQuotaExceededErrorMessageType.Raw,
  ElevenLabs.TranslateQuotaExceededErrorMessageType
> = translateQuotaExceededErrorMessageType;

export declare namespace TranslateQuotaExceededErrorMessageType {
  export type Raw = 'quota_exceeded';
}
