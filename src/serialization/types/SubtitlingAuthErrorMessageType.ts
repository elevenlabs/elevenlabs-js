import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingAuthErrorMessageType } from '../../api/types/SubtitlingAuthErrorMessageType';

export const SubtitlingAuthErrorMessageType: core.serialization.Schema<
  SubtitlingAuthErrorMessageType.Raw,
  ElevenLabs.SubtitlingAuthErrorMessageType
> = subtitlingAuthErrorMessageType;

export declare namespace SubtitlingAuthErrorMessageType {
  export type Raw = 'auth_error';
}
