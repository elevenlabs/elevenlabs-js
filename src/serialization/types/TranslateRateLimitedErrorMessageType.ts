import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateRateLimitedErrorMessageType } from '../../api/types/TranslateRateLimitedErrorMessageType';

export const TranslateRateLimitedErrorMessageType: core.serialization.Schema<
  TranslateRateLimitedErrorMessageType.Raw,
  ElevenLabs.TranslateRateLimitedErrorMessageType
> = translateRateLimitedErrorMessageType;

export declare namespace TranslateRateLimitedErrorMessageType {
  export type Raw = 'rate_limited';
}
