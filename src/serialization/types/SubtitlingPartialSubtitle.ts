import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingPartialSubtitleRequest,
  subtitlingPartialSubtitleResponse,
} from '../../api/types/SubtitlingPartialSubtitle';
import type { SubtitlingPartialSubtitleMessageType } from './SubtitlingPartialSubtitleMessageType';

export const SubtitlingPartialSubtitle: core.serialization.Schema<
  SubtitlingPartialSubtitle.Raw,
  ElevenLabs.SubtitlingPartialSubtitle
> = subtitlingPartialSubtitleResponse as unknown as core.serialization.Schema<
  SubtitlingPartialSubtitle.Raw,
  ElevenLabs.SubtitlingPartialSubtitle
>;

export declare namespace SubtitlingPartialSubtitle {
  export interface Raw {
    message_type: SubtitlingPartialSubtitleMessageType.Raw;
    cue_index: number;
    lines: string[];
    start_ms: number;
  }
}
