import * as core from '../../core';
import { DubbingMediaReference, dubbingMediaReference } from './DubbingMediaReference';
import { SpeakerTrack, speakerTrack } from './SpeakerTrack';
import { SpeakerSegment, speakerSegment } from './SpeakerSegment';
import { Render, render } from './Render';

export interface DubbingResource {
  id: string;
  version: number;
  sourceLanguage: string;
  targetLanguages: string[];
  input: DubbingMediaReference;
  background?: DubbingMediaReference;
  foreground?: DubbingMediaReference;
  speakerTracks: Record<string, SpeakerTrack>;
  speakerSegments: Record<string, SpeakerSegment>;
  renders: Record<string, Render>;
}
/**
 * zurg schema for the DubbingResource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingResource: core.serialization.Schema<any, DubbingResource> =
  core.serialization.object({
    id: core.serialization.string(),
    version: core.serialization.number(),
    sourceLanguage: core.serialization.property('source_language', core.serialization.string()),
    targetLanguages: core.serialization.property(
      'target_languages',
      core.serialization.list(core.serialization.string()),
    ),
    input: core.serialization.lazy(() => dubbingMediaReference),
    background: core.serialization.lazy(() => dubbingMediaReference).optional(),
    foreground: core.serialization.lazy(() => dubbingMediaReference).optional(),
    speakerTracks: core.serialization.property(
      'speaker_tracks',
      core.serialization.record(
        core.serialization.string(),
        core.serialization.lazy(() => speakerTrack),
      ),
    ),
    speakerSegments: core.serialization.property(
      'speaker_segments',
      core.serialization.record(
        core.serialization.string(),
        core.serialization.lazy(() => speakerSegment),
      ),
    ),
    renders: core.serialization.record(
      core.serialization.string(),
      core.serialization.lazy(() => render),
    ),
  });
export const dubbingResourceResponse = dubbingResource;
export const dubbingResourceRequest = dubbingResource;
