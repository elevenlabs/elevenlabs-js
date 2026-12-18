import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speakerTrackRequest, speakerTrackResponse } from '../../api/types/SpeakerTrack';
import type { DubbingMediaReference } from './DubbingMediaReference';

export const SpeakerTrack: core.serialization.Schema<SpeakerTrack.Raw, ElevenLabs.SpeakerTrack> =
  speakerTrackResponse;

export declare namespace SpeakerTrack {
  export interface Raw {
    id: string;
    media_ref: DubbingMediaReference.Raw;
    speaker_name: string;
    voices: Record<string, string>;
    segments: string[];
  }
}
