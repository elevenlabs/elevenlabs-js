import * as core from '../../../../../../core';
import { QualityPresetType, qualityPresetType } from '../../../../../types/QualityPresetType';
import {
  CreateProjectsRequestTargetAudience,
  createProjectsRequestTargetAudience,
} from './CreateProjectsRequestTargetAudience';
import {
  CreateProjectsRequestFiction,
  createProjectsRequestFiction,
} from './CreateProjectsRequestFiction';
import {
  CreateProjectsRequestApplyTextNormalization,
  createProjectsRequestApplyTextNormalization,
} from './CreateProjectsRequestApplyTextNormalization';
import {
  CreateProjectsRequestSourceType,
  createProjectsRequestSourceType,
} from './CreateProjectsRequestSourceType';

export interface BodyCreateStudioProjectV1StudioProjectsPost {
  /** The name of the Studio project, used for identification only. */
  name: string;
  /** The voice_id that corresponds to the default voice used for new titles. */
  defaultTitleVoiceId?: string;
  /** The voice_id that corresponds to the default voice used for new paragraphs. */
  defaultParagraphVoiceId?: string;
  /** The ID of the model to be used for this Studio project, you can query GET /v1/models to list all available models. */
  defaultModelId?: string;
  /** An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank. */
  fromUrl?: string;
  /** An optional .epub, .pdf, .txt or similar file can be provided. If provided, we will initialize the Studio project with its content. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank. */
  fromDocument?: core.file.Uploadable;
  /** 
    An optional content to initialize the Studio project with. If this is set, 'from_url' and 'from_document' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.

    Example:
    [{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]
     */
  fromContentJson?: string;
  /** Output quality of the generated audio. Must be one of:
'standard' - standard output format, 128kbps with 44.1kHz sample rate.
'high' - high quality output format, 192kbps with 44.1kHz sample rate and major improvements on our side.
'ultra' - ultra quality output format, 192kbps with 44.1kHz sample rate and highest improvements on our side.
'ultra_lossless' - ultra quality output format, 705.6kbps with 44.1kHz sample rate and highest improvements on our side in a fully lossless format.
If not provided, defaults to the highest quality preset available on your subscription tier.
 */
  qualityPreset?: QualityPresetType;
  /** An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download. */
  title?: string;
  /** An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download. */
  author?: string;
  /** An optional description of the Studio project. */
  description?: string;
  /** An optional list of genres associated with the Studio project. */
  genres?: string[];
  /** An optional target audience of the Studio project. */
  targetAudience?: CreateProjectsRequestTargetAudience;
  /** An optional language of the Studio project. Two-letter language code (ISO 639-1). */
  language?: string;
  /** An optional content type of the Studio project. */
  contentType?: string;
  /** An optional original publication date of the Studio project, in the format YYYY-MM-DD or YYYY. */
  originalPublicationDate?: string;
  /** An optional specification of whether this Studio project contains mature content. */
  matureContent?: boolean;
  /** An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download. */
  isbnNumber?: string;
  /** [Deprecated] When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements */
  acxVolumeNormalization?: boolean;
  /** When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements */
  volumeNormalization?: boolean;
  /** A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form 'pronunciation_dictionary_locators="{\"pronunciation_dictionary_id\":\"Vmd4Zor6fplcA7WrINey\",\"version_id\":\"hRPaxjlTdR7wFMhV4w0b\"}"' --form 'pronunciation_dictionary_locators="{\"pronunciation_dictionary_id\":\"JzWtcGQMJ6bnlWwyMo7e\",\"version_id\":\"lbmwxiLu4q6txYxgdZqn\"}"'. */
  pronunciationDictionaryLocators?: string[];
  /** 
    A url that will be called by our service when the Studio project is converted. Request will contain a json blob containing the status of the conversion
    Messages:
    1. When project was converted successfully:
    {
      type: "project_conversion_status",
      event_timestamp: 1234567890,
      data: {
        request_id: "1234567890",
        project_id: "21m00Tcm4TlvDq8ikWAM",
        conversion_status: "success",
        project_snapshot_id: "22m00Tcm4TlvDq8ikMAT",
        error_details: None,
      }
    }
    2. When project conversion failed:
    {
      type: "project_conversion_status",
      event_timestamp: 1234567890,
      data: {
        request_id: "1234567890",
        project_id: "21m00Tcm4TlvDq8ikWAM",
        conversion_status: "error",
        project_snapshot_id: None,
        error_details: "Error details if conversion failed"
      }
    }

    3. When chapter was converted successfully:
    {
      type: "chapter_conversion_status",
      event_timestamp: 1234567890,
      data: {
        request_id: "1234567890",
        project_id: "21m00Tcm4TlvDq8ikWAM",
        chapter_id: "22m00Tcm4TlvDq8ikMAT",
        conversion_status: "success",
        chapter_snapshot_id: "23m00Tcm4TlvDq8ikMAV",
        error_details: None,
      }
    }
    4. When chapter conversion failed:
    {
      type: "chapter_conversion_status",
      event_timestamp: 1234567890,
      data: {
        request_id: "1234567890",
        project_id: "21m00Tcm4TlvDq8ikWAM",
        chapter_id: "22m00Tcm4TlvDq8ikMAT",
        conversion_status: "error",
        chapter_snapshot_id: None,
        error_details: "Error details if conversion failed"
      }
    }
     */
  callbackUrl?: string;
  /** An optional specification of whether the content of this Studio project is fiction. */
  fiction?: CreateProjectsRequestFiction;
  /** 
    This parameter controls text normalization with four modes: 'auto', 'on', 'apply_english' and 'off'.
    When set to 'auto', the system will automatically decide whether to apply text normalization
    (e.g., spelling out numbers). With 'on', text normalization will always be applied, while
    with 'off', it will be skipped. 'apply_english' is the same as 'on' but will assume that text is in English.
     */
  applyTextNormalization?: CreateProjectsRequestApplyTextNormalization;
  /** Whether to auto convert the Studio project to audio or not. */
  autoConvert?: boolean;
  /** [Alpha Feature] Whether automatically assign voices to phrases in the create Project. */
  autoAssignVoices?: boolean;
  /** The type of Studio project to create. */
  sourceType?: CreateProjectsRequestSourceType;
  /**     Optional voice settings overrides for the project, encoded as a list of JSON strings.

    Example:
    ["{\"voice_id\": \"21m00Tcm4TlvDq8ikWAM\", \"stability\": 0.7, \"similarity_boost\": 0.8, \"style\": 0.5, \"speed\": 1.0, \"use_speaker_boost\": true}"]
     */
  voiceSettings?: string[];
  /** If true, creates a corresponding read for direct publishing in draft state */
  createPublishingRead?: boolean;
}
/**
 * zurg schema for the BodyCreateStudioProjectV1StudioProjectsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateStudioProjectV1StudioProjectsPost: core.serialization.Schema<
  any,
  BodyCreateStudioProjectV1StudioProjectsPost
> = core.serialization.object({
  name: core.serialization.string(),
  defaultTitleVoiceId: core.serialization.property(
    'default_title_voice_id',
    core.serialization.string().optional(),
  ),
  defaultParagraphVoiceId: core.serialization.property(
    'default_paragraph_voice_id',
    core.serialization.string().optional(),
  ),
  defaultModelId: core.serialization.property(
    'default_model_id',
    core.serialization.string().optional(),
  ),
  fromUrl: core.serialization.property('from_url', core.serialization.string().optional()),
  fromDocument: core.serialization.property(
    'from_document',
    (
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >
    ).optional(),
  ),
  fromContentJson: core.serialization.property(
    'from_content_json',
    core.serialization.string().optional(),
  ),
  qualityPreset: core.serialization.property(
    'quality_preset',
    core.serialization.lazy(() => qualityPresetType).optional(),
  ),
  title: core.serialization.string().optional(),
  author: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  genres: core.serialization.list(core.serialization.string()).optional(),
  targetAudience: core.serialization.property(
    'target_audience',
    core.serialization.lazy(() => createProjectsRequestTargetAudience).optional(),
  ),
  language: core.serialization.string().optional(),
  contentType: core.serialization.property('content_type', core.serialization.string().optional()),
  originalPublicationDate: core.serialization.property(
    'original_publication_date',
    core.serialization.string().optional(),
  ),
  matureContent: core.serialization.property(
    'mature_content',
    core.serialization.boolean().optional(),
  ),
  isbnNumber: core.serialization.property('isbn_number', core.serialization.string().optional()),
  acxVolumeNormalization: core.serialization.property(
    'acx_volume_normalization',
    core.serialization.boolean().optional(),
  ),
  volumeNormalization: core.serialization.property(
    'volume_normalization',
    core.serialization.boolean().optional(),
  ),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  callbackUrl: core.serialization.property('callback_url', core.serialization.string().optional()),
  fiction: core.serialization.lazy(() => createProjectsRequestFiction).optional(),
  applyTextNormalization: core.serialization.property(
    'apply_text_normalization',
    core.serialization.lazy(() => createProjectsRequestApplyTextNormalization).optional(),
  ),
  autoConvert: core.serialization.property('auto_convert', core.serialization.boolean().optional()),
  autoAssignVoices: core.serialization.property(
    'auto_assign_voices',
    core.serialization.boolean().optional(),
  ),
  sourceType: core.serialization.property(
    'source_type',
    core.serialization.lazy(() => createProjectsRequestSourceType).optional(),
  ),
  voiceSettings: core.serialization.property(
    'voice_settings',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  createPublishingRead: core.serialization.property(
    'create_publishing_read',
    core.serialization.boolean().optional(),
  ),
});
export const bodyCreateStudioProjectV1StudioProjectsPostResponse =
  bodyCreateStudioProjectV1StudioProjectsPost;
export const bodyCreateStudioProjectV1StudioProjectsPostRequest =
  bodyCreateStudioProjectV1StudioProjectsPost;
