import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingErrorMessageType } from '../../api/types/SubtitlingErrorMessageType';

export const SubtitlingErrorMessageType: core.serialization.Schema<
  SubtitlingErrorMessageType.Raw,
  ElevenLabs.SubtitlingErrorMessageType
> = subtitlingErrorMessageType;

export declare namespace SubtitlingErrorMessageType {
  export type Raw = 'error';
}
