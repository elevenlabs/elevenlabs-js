import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingCommittedSubtitleMessageType } from '../../api/types/SubtitlingCommittedSubtitleMessageType';

export const SubtitlingCommittedSubtitleMessageType: core.serialization.Schema<
  SubtitlingCommittedSubtitleMessageType.Raw,
  ElevenLabs.SubtitlingCommittedSubtitleMessageType
> = subtitlingCommittedSubtitleMessageType;

export declare namespace SubtitlingCommittedSubtitleMessageType {
  export type Raw = 'committed_subtitle';
}
