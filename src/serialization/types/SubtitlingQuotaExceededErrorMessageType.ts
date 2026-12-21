import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingQuotaExceededErrorMessageType } from '../../api/types/SubtitlingQuotaExceededErrorMessageType';

export const SubtitlingQuotaExceededErrorMessageType: core.serialization.Schema<
  SubtitlingQuotaExceededErrorMessageType.Raw,
  ElevenLabs.SubtitlingQuotaExceededErrorMessageType
> = subtitlingQuotaExceededErrorMessageType;

export declare namespace SubtitlingQuotaExceededErrorMessageType {
  export type Raw = 'quota_exceeded';
}
