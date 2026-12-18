import * as core from '../../core';
import {
  SpeakerSeparationResponseModelStatus,
  speakerSeparationResponseModelStatus,
} from './SpeakerSeparationResponseModelStatus';
import { SpeakerResponseModel, speakerResponseModel } from './SpeakerResponseModel';

export interface SpeakerSeparationResponseModel {
  /** The ID of the voice. */
  voiceId: string;
  /** The ID of the sample. */
  sampleId: string;
  /** The status of the speaker separation. */
  status: SpeakerSeparationResponseModelStatus;
  /** The speakers of the sample. */
  speakers?: Record<string, SpeakerResponseModel>;
  /** The IDs of the selected speakers. */
  selectedSpeakerIds?: string[];
}
/**
 * zurg schema for the SpeakerSeparationResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakerSeparationResponseModel: core.serialization.Schema<
  any,
  SpeakerSeparationResponseModel
> = core.serialization.object({
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  sampleId: core.serialization.property('sample_id', core.serialization.string()),
  status: core.serialization.lazy(() => speakerSeparationResponseModelStatus),
  speakers: core.serialization
    .record(
      core.serialization.string(),
      core.serialization.lazy(() => speakerResponseModel),
    )
    .optional(),
  selectedSpeakerIds: core.serialization.property(
    'selected_speaker_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const speakerSeparationResponseModelResponse = speakerSeparationResponseModel;
export const speakerSeparationResponseModelRequest = speakerSeparationResponseModel;
