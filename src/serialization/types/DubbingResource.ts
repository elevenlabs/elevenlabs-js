import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingResourceRequest, dubbingResourceResponse } from '../../api/types/DubbingResource';
import type { DubbingMediaReference } from './DubbingMediaReference';
import type { Render } from './Render';
import type { SpeakerSegment } from './SpeakerSegment';
import type { SpeakerTrack } from './SpeakerTrack';

export const DubbingResource: core.serialization.Schema<
  DubbingResource.Raw,
  ElevenLabs.DubbingResource
> = dubbingResourceResponse;

export declare namespace DubbingResource {
  export interface Raw {
    id: string;
    version: number;
    source_language: string;
    target_languages: string[];
    input: DubbingMediaReference.Raw;
    background: DubbingMediaReference.Raw | null;
    foreground: DubbingMediaReference.Raw | null;
    speaker_tracks: Record<string, SpeakerTrack.Raw>;
    speaker_segments: Record<string, SpeakerSegment.Raw>;
    renders: Record<string, Render.Raw>;
  }
}
