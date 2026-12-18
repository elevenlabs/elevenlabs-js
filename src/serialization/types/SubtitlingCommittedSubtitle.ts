import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingCommittedSubtitleRequest,
  subtitlingCommittedSubtitleResponse,
} from '../../api/types/SubtitlingCommittedSubtitle';
import type { SubtitlingCommittedSubtitleMessageType } from './SubtitlingCommittedSubtitleMessageType';

export const SubtitlingCommittedSubtitle: core.serialization.Schema<
  SubtitlingCommittedSubtitle.Raw,
  ElevenLabs.SubtitlingCommittedSubtitle
> = subtitlingCommittedSubtitleResponse as unknown as core.serialization.Schema<
  SubtitlingCommittedSubtitle.Raw,
  ElevenLabs.SubtitlingCommittedSubtitle
>;

export declare namespace SubtitlingCommittedSubtitle {
  export interface Raw {
    message_type: SubtitlingCommittedSubtitleMessageType.Raw;
    cue_index: number;
    lines: string[];
    start_ms: number;
    end_ms: number;
  }
}
