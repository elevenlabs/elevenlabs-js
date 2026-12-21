import * as core from '../../core';
import {
  SpeechToTextWordResponseModel,
  speechToTextWordResponseModel,
} from './SpeechToTextWordResponseModel';
import {
  AdditionalFormatResponseModel,
  additionalFormatResponseModel,
} from './AdditionalFormatResponseModel';
import { DetectedEntity, detectedEntity } from './DetectedEntity';
import {
  SpeechToTextChunkResponseModelEditedTranscript,
  speechToTextChunkResponseModelEditedTranscript,
} from './SpeechToTextChunkResponseModelEditedTranscript';

/**
 * Chunk-level detail of the transcription with timing information.
 */
export interface SpeechToTextChunkResponseModel {
  /** The detected language code (e.g. 'eng' for English). */
  languageCode: string;
  /** The confidence score of the language detection (0 to 1). */
  languageProbability: number;
  /** The raw text of the transcription. */
  text: string;
  /** List of words with their timing information. */
  words: SpeechToTextWordResponseModel[];
  /** The channel index this transcript belongs to (for multichannel audio). */
  channelIndex?: number;
  /** Requested additional formats of the transcript. */
  additionalFormats?: AdditionalFormatResponseModel[];
  /** The transcription ID of the response. */
  transcriptionId?: string;
  /** List of detected entities with their text, type, and character positions in the transcript. */
  entities?: DetectedEntity[];
  /** The duration of the audio that was transcribed in seconds. */
  audioDurationSecs?: number;
  /** Result of the optional transcript edit: the edited text, or an error if it could not be produced. Absent when no edit was requested. On success, both `text` and `edited_text` hold the edited transcript; compare them with the top-level `text` to see what changed. */
  editedTranscript?: SpeechToTextChunkResponseModelEditedTranscript;
  /** Names inferred for diarized speakers, keyed by speaker_id. Only set when infer_speaker_names is true. If several speakers get the same name, later ones get a ' (2)', ' (3)', ... suffix. */
  speakerNames?: Record<string, string>;
}
/**
 * zurg schema for the SpeechToTextChunkResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechToTextChunkResponseModel: core.serialization.Schema<
  any,
  SpeechToTextChunkResponseModel
> = core.serialization.object({
  languageCode: core.serialization.property('language_code', core.serialization.string()),
  languageProbability: core.serialization.property(
    'language_probability',
    core.serialization.number(),
  ),
  text: core.serialization.string(),
  words: core.serialization.list(core.serialization.lazy(() => speechToTextWordResponseModel)),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
  additionalFormats: core.serialization.property(
    'additional_formats',
    core.serialization
      .list(core.serialization.lazy(() => additionalFormatResponseModel))
      .optional(),
  ),
  transcriptionId: core.serialization.property(
    'transcription_id',
    core.serialization.string().optional(),
  ),
  entities: core.serialization.list(core.serialization.lazy(() => detectedEntity)).optional(),
  audioDurationSecs: core.serialization.property(
    'audio_duration_secs',
    core.serialization.number().optional(),
  ),
  editedTranscript: core.serialization.property(
    'edited_transcript',
    core.serialization.lazy(() => speechToTextChunkResponseModelEditedTranscript).optional(),
  ),
  speakerNames: core.serialization.property(
    'speaker_names',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
});
export const speechToTextChunkResponseModelResponse = speechToTextChunkResponseModel;
export const speechToTextChunkResponseModelRequest = speechToTextChunkResponseModel;
