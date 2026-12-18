import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingRateLimitedErrorMessageType } from '../../api/types/SubtitlingRateLimitedErrorMessageType';

export const SubtitlingRateLimitedErrorMessageType: core.serialization.Schema<
  SubtitlingRateLimitedErrorMessageType.Raw,
  ElevenLabs.SubtitlingRateLimitedErrorMessageType
> = subtitlingRateLimitedErrorMessageType;

export declare namespace SubtitlingRateLimitedErrorMessageType {
  export type Raw = 'rate_limited';
}
