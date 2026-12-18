import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speakersMergedRequest, speakersMergedResponse } from '../../api/types/SpeakersMerged';
import type { SpeakersMergedMessageType } from './SpeakersMergedMessageType';

export const SpeakersMerged: core.serialization.Schema<
  SpeakersMerged.Raw,
  ElevenLabs.SpeakersMerged
> = speakersMergedResponse;

export declare namespace SpeakersMerged {
  export interface Raw {
    message_type?: SpeakersMergedMessageType.Raw | null;
    channel_index?: number | null;
    from_speaker_id: string;
    to_speaker_id: string;
  }
}
