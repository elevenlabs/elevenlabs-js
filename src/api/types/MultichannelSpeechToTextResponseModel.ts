import * as core from '../../core';
import {
  SpeechToTextChunkResponseModel,
  speechToTextChunkResponseModel,
} from './SpeechToTextChunkResponseModel';

/**
 * Response model for multichannel speech-to-text transcription.
 */
export interface MultichannelSpeechToTextResponseModel {
  /** List of transcripts, one for each audio channel. Each transcript contains the text and word-level details for its respective channel. */
  transcripts: SpeechToTextChunkResponseModel[];
  /** The transcription ID of the response. */
  transcriptionId?: string;
  /** The duration of the audio that was transcribed across all channels in seconds. */
  audioDurationSecs?: number;
}
/**
 * zurg schema for the MultichannelSpeechToTextResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const multichannelSpeechToTextResponseModel: core.serialization.Schema<
  any,
  MultichannelSpeechToTextResponseModel
> = core.serialization.object({
  transcripts: core.serialization.list(
    core.serialization.lazy(() => speechToTextChunkResponseModel),
  ),
  transcriptionId: core.serialization.property(
    'transcription_id',
    core.serialization.string().optional(),
  ),
  audioDurationSecs: core.serialization.property(
    'audio_duration_secs',
    core.serialization.number().optional(),
  ),
});
export const multichannelSpeechToTextResponseModelResponse = multichannelSpeechToTextResponseModel;
export const multichannelSpeechToTextResponseModelRequest = multichannelSpeechToTextResponseModel;
