import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingPartialSubtitleMessageType } from '../../api/types/SubtitlingPartialSubtitleMessageType';

export const SubtitlingPartialSubtitleMessageType: core.serialization.Schema<
  SubtitlingPartialSubtitleMessageType.Raw,
  ElevenLabs.SubtitlingPartialSubtitleMessageType
> = subtitlingPartialSubtitleMessageType;

export declare namespace SubtitlingPartialSubtitleMessageType {
  export type Raw = 'partial_subtitle';
}
