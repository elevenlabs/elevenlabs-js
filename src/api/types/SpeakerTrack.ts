import * as core from '../../core';
import { DubbingMediaReference, dubbingMediaReference } from './DubbingMediaReference';

export interface SpeakerTrack {
  id: string;
  mediaRef: DubbingMediaReference;
  speakerName: string;
  voices: Record<string, string>;
  segments: string[];
}
/**
 * zurg schema for the SpeakerTrack model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakerTrack: core.serialization.Schema<any, SpeakerTrack> = core.serialization.object(
  {
    id: core.serialization.string(),
    mediaRef: core.serialization.property(
      'media_ref',
      core.serialization.lazy(() => dubbingMediaReference),
    ),
    speakerName: core.serialization.property('speaker_name', core.serialization.string()),
    voices: core.serialization.record(core.serialization.string(), core.serialization.string()),
    segments: core.serialization.list(core.serialization.string()),
  },
);
export const speakerTrackResponse = speakerTrack;
export const speakerTrackRequest = speakerTrack;
