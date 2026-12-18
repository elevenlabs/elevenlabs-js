import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodySpeechToTextV1SpeechToTextPostRequest,
  bodySpeechToTextV1SpeechToTextPostResponse,
} from '../../../../api/resources/speechToText/types/BodySpeechToTextV1SpeechToTextPost';
import type { ExportOptions } from '../../../types/ExportOptions';
import type { ConvertSpeechToTextRequestEntityDetection } from './ConvertSpeechToTextRequestEntityDetection';
import type { ConvertSpeechToTextRequestEntityRedaction } from './ConvertSpeechToTextRequestEntityRedaction';
import type { ConvertSpeechToTextRequestFileFormat } from './ConvertSpeechToTextRequestFileFormat';
import type { ConvertSpeechToTextRequestMultichannelOutputStyle } from './ConvertSpeechToTextRequestMultichannelOutputStyle';
import type { ConvertSpeechToTextRequestNumbersFormat } from './ConvertSpeechToTextRequestNumbersFormat';
import type { ConvertSpeechToTextRequestTimestampsGranularity } from './ConvertSpeechToTextRequestTimestampsGranularity';
import type { ConvertSpeechToTextRequestWebhookMetadata } from './ConvertSpeechToTextRequestWebhookMetadata';

export const BodySpeechToTextV1SpeechToTextPost: core.serialization.Schema<
  BodySpeechToTextV1SpeechToTextPost.Raw,
  ElevenLabs.speechToText.BodySpeechToTextV1SpeechToTextPost
> = bodySpeechToTextV1SpeechToTextPostResponse as unknown as core.serialization.Schema<
  BodySpeechToTextV1SpeechToTextPost.Raw,
  ElevenLabs.speechToText.BodySpeechToTextV1SpeechToTextPost
>;

export declare namespace BodySpeechToTextV1SpeechToTextPost {
  export interface Raw {
    model_id: string;
    file?: core.file.Uploadable | null;
    language_code?: string | null;
    secondary_language_codes?: string[] | null;
    numbers_format?: ConvertSpeechToTextRequestNumbersFormat.Raw | null;
    transcript_edit?: string | null;
    tag_audio_events?: boolean | null;
    num_speakers?: number | null;
    timestamps_granularity?: ConvertSpeechToTextRequestTimestampsGranularity.Raw | null;
    diarize?: boolean | null;
    diarization_threshold?: number | null;
    additional_formats?: ExportOptions.Raw[] | null;
    file_format?: ConvertSpeechToTextRequestFileFormat.Raw | null;
    source_url?: string | null;
    webhook?: boolean | null;
    webhook_id?: string | null;
    temperature?: number | null;
    seed?: number | null;
    use_multi_channel?: boolean | null;
    multichannel_output_style?: ConvertSpeechToTextRequestMultichannelOutputStyle.Raw | null;
    webhook_metadata?: ConvertSpeechToTextRequestWebhookMetadata.Raw | null;
    entity_detection?: ConvertSpeechToTextRequestEntityDetection.Raw | null;
    no_verbatim?: boolean | null;
    use_speaker_library?: boolean | null;
    detect_speaker_roles?: boolean | null;
    infer_speaker_names?: boolean | null;
    entity_redaction?: ConvertSpeechToTextRequestEntityRedaction.Raw | null;
    entity_redaction_mode?: string | null;
    keyterms?: string[] | null;
  }
}
