import * as core from '../../../../core';
import {
  ConvertSpeechToTextRequestNumbersFormat,
  convertSpeechToTextRequestNumbersFormat,
} from './ConvertSpeechToTextRequestNumbersFormat';
import {
  ConvertSpeechToTextRequestTimestampsGranularity,
  convertSpeechToTextRequestTimestampsGranularity,
} from './ConvertSpeechToTextRequestTimestampsGranularity';
import { ExportOptions, exportOptions } from '../../../types/ExportOptions';
import {
  ConvertSpeechToTextRequestFileFormat,
  convertSpeechToTextRequestFileFormat,
} from './ConvertSpeechToTextRequestFileFormat';
import {
  ConvertSpeechToTextRequestMultichannelOutputStyle,
  convertSpeechToTextRequestMultichannelOutputStyle,
} from './ConvertSpeechToTextRequestMultichannelOutputStyle';
import {
  ConvertSpeechToTextRequestWebhookMetadata,
  convertSpeechToTextRequestWebhookMetadata,
} from './ConvertSpeechToTextRequestWebhookMetadata';
import {
  ConvertSpeechToTextRequestEntityDetection,
  convertSpeechToTextRequestEntityDetection,
} from './ConvertSpeechToTextRequestEntityDetection';
import {
  ConvertSpeechToTextRequestEntityRedaction,
  convertSpeechToTextRequestEntityRedaction,
} from './ConvertSpeechToTextRequestEntityRedaction';
import { AdditionalFormats } from '../../../types/AdditionalFormats';
import { BodySpeechToTextV1SpeechToTextPost } from '../client/requests/BodySpeechToTextV1SpeechToTextPost';

export type { BodySpeechToTextV1SpeechToTextPost };
/**
 * zurg schema for the BodySpeechToTextV1SpeechToTextPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySpeechToTextV1SpeechToTextPost = core.serialization.object({
  modelId: core.serialization.property('model_id', core.serialization.string()),
  file: (
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >
  ).optional(),
  languageCode: core.serialization.property(
    'language_code',
    core.serialization.string().optional(),
  ),
  secondaryLanguageCodes: core.serialization.property(
    'secondary_language_codes',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  numbersFormat: core.serialization.property(
    'numbers_format',
    core.serialization.lazy(() => convertSpeechToTextRequestNumbersFormat).optional(),
  ),
  transcriptEdit: core.serialization.property(
    'transcript_edit',
    core.serialization.string().optional(),
  ),
  tagAudioEvents: core.serialization.property(
    'tag_audio_events',
    core.serialization.boolean().optional(),
  ),
  numSpeakers: core.serialization.property('num_speakers', core.serialization.number().optional()),
  timestampsGranularity: core.serialization.property(
    'timestamps_granularity',
    core.serialization.lazy(() => convertSpeechToTextRequestTimestampsGranularity).optional(),
  ),
  diarize: core.serialization.boolean().optional(),
  diarizationThreshold: core.serialization.property(
    'diarization_threshold',
    core.serialization.number().optional(),
  ),
  additionalFormats: core.serialization.property(
    'additional_formats',
    core.serialization.list(core.serialization.lazy(() => exportOptions)).optional(),
  ),
  fileFormat: core.serialization.property(
    'file_format',
    core.serialization.lazy(() => convertSpeechToTextRequestFileFormat).optional(),
  ),
  sourceUrl: core.serialization.property('source_url', core.serialization.string().optional()),
  webhook: core.serialization.boolean().optional(),
  webhookId: core.serialization.property('webhook_id', core.serialization.string().optional()),
  temperature: core.serialization.number().optional(),
  seed: core.serialization.number().optional(),
  useMultiChannel: core.serialization.property(
    'use_multi_channel',
    core.serialization.boolean().optional(),
  ),
  multichannelOutputStyle: core.serialization.property(
    'multichannel_output_style',
    core.serialization.lazy(() => convertSpeechToTextRequestMultichannelOutputStyle).optional(),
  ),
  webhookMetadata: core.serialization.property(
    'webhook_metadata',
    core.serialization.lazy(() => convertSpeechToTextRequestWebhookMetadata).optional(),
  ),
  entityDetection: core.serialization.property(
    'entity_detection',
    core.serialization.lazy(() => convertSpeechToTextRequestEntityDetection).optional(),
  ),
  noVerbatim: core.serialization.property('no_verbatim', core.serialization.boolean().optional()),
  useSpeakerLibrary: core.serialization.property(
    'use_speaker_library',
    core.serialization.boolean().optional(),
  ),
  detectSpeakerRoles: core.serialization.property(
    'detect_speaker_roles',
    core.serialization.boolean().optional(),
  ),
  inferSpeakerNames: core.serialization.property(
    'infer_speaker_names',
    core.serialization.boolean().optional(),
  ),
  entityRedaction: core.serialization.property(
    'entity_redaction',
    core.serialization.lazy(() => convertSpeechToTextRequestEntityRedaction).optional(),
  ),
  entityRedactionMode: core.serialization.property(
    'entity_redaction_mode',
    core.serialization.string().optional(),
  ),
  keyterms: core.serialization.list(core.serialization.string()).optional(),
});
export const bodySpeechToTextV1SpeechToTextPostResponse = bodySpeechToTextV1SpeechToTextPost;
export const bodySpeechToTextV1SpeechToTextPostRequest = bodySpeechToTextV1SpeechToTextPost;
