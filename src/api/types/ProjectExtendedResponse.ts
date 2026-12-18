import * as core from '../../core';
import {
  ProjectExtendedResponseTargetAudience,
  projectExtendedResponseTargetAudience,
} from './ProjectExtendedResponseTargetAudience';
import { ProjectState, projectState } from './ProjectState';
import {
  ProjectExtendedResponseAccessLevel,
  projectExtendedResponseAccessLevel,
} from './ProjectExtendedResponseAccessLevel';
import {
  ProjectExtendedResponseFiction,
  projectExtendedResponseFiction,
} from './ProjectExtendedResponseFiction';
import {
  ProjectCreationMetaResponseModel,
  projectCreationMetaResponseModel,
} from './ProjectCreationMetaResponseModel';
import {
  ProjectExtendedResponseSourceType,
  projectExtendedResponseSourceType,
} from './ProjectExtendedResponseSourceType';
import { CaptionStyleModel, captionStyleModel } from './CaptionStyleModel';
import {
  ProjectExtendedResponseAspectRatio,
  projectExtendedResponseAspectRatio,
} from './ProjectExtendedResponseAspectRatio';
import { StudioAgentSettingsModel, studioAgentSettingsModel } from './StudioAgentSettingsModel';
import { QualityPresetType, qualityPresetType } from './QualityPresetType';
import { ChapterResponse, chapterResponse } from './ChapterResponse';
import {
  PronunciationDictionaryVersionResponseModel,
  pronunciationDictionaryVersionResponseModel,
} from './PronunciationDictionaryVersionResponseModel';
import {
  PronunciationDictionaryLocatorResponseModel,
  pronunciationDictionaryLocatorResponseModel,
} from './PronunciationDictionaryLocatorResponseModel';
import {
  ProjectExtendedResponseApplyTextNormalization,
  projectExtendedResponseApplyTextNormalization,
} from './ProjectExtendedResponseApplyTextNormalization';
import {
  ProjectExtendedResponseAssetsItem,
  projectExtendedResponseAssetsItem,
} from './ProjectExtendedResponseAssetsItem';
import { ProjectVoiceResponseModel, projectVoiceResponseModel } from './ProjectVoiceResponseModel';
import { Voice, voice } from './Voice';
import {
  DirectPublishingReadResponseModel,
  directPublishingReadResponseModel,
} from './DirectPublishingReadResponseModel';

export interface ProjectExtendedResponse {
  /** The ID of the project. */
  projectId: string;
  /** The name of the project. */
  name: string;
  /** The creation date of the project. */
  createDateUnix: number;
  /** The user ID who created the project. */
  createdByUserId?: string;
  /** The default title project voice reference ID. */
  defaultTitleVoiceRefId: string;
  /** The default paragraph project voice reference ID. */
  defaultParagraphVoiceRefId: string;
  /** The default model ID. */
  defaultModelId: string;
  /** The last conversion date of the project. */
  lastConversionDateUnix?: number;
  /** Whether the project can be downloaded. */
  canBeDownloaded: boolean;
  /** The title of the project. */
  title?: string;
  /** The author of the project. */
  author?: string;
  /** The description of the project. */
  description?: string;
  /** List of genres of the project. */
  genres?: string[];
  /** The cover image URL of the project. */
  coverImageUrl?: string;
  /** The target audience of the project. */
  targetAudience?: ProjectExtendedResponseTargetAudience;
  /** Two-letter language code (ISO 639-1) of the language of the project. */
  language?: string;
  /** The content type of the project, e.g. 'Novel' or 'Short Story' */
  contentType?: string;
  /** The original publication date of the project. */
  originalPublicationDate?: string;
  /** Whether the project contains mature content. */
  matureContent?: boolean;
  /** The ISBN number of the project. */
  isbnNumber?: string;
  /** Whether the project uses volume normalization. */
  volumeNormalization: boolean;
  /** The state of the project. */
  state: ProjectState;
  /** The access level of the project. */
  accessLevel: ProjectExtendedResponseAccessLevel;
  /** Whether the project is fiction. */
  fiction?: ProjectExtendedResponseFiction;
  /** Whether quality check is enabled for this project. */
  qualityCheckOn: boolean;
  /** Whether quality check is enabled on the project when bulk converting. */
  qualityCheckOnWhenBulkConvert: boolean;
  /** The creation meta of the project. */
  creationMeta?: ProjectCreationMetaResponseModel;
  /** The source type of the project. */
  sourceType?: ProjectExtendedResponseSourceType;
  /** Whether chapters are enabled for the project. */
  chaptersEnabled?: boolean;
  /** Whether captions are enabled for the project. */
  captionsEnabled?: boolean;
  /** Global styling to be applied to all captions */
  captionStyle?: CaptionStyleModel;
  /** Styling changes that have been made to the provided templates */
  captionStyleTemplateOverrides?: Record<string, CaptionStyleModel>;
  /** The public share ID of the project. */
  publicShareId?: string;
  /** The aspect ratio of the project. */
  aspectRatio?: ProjectExtendedResponseAspectRatio;
  /** Agent-related settings for the project */
  agentSettings?: StudioAgentSettingsModel;
  qualityPreset: QualityPresetType;
  /** List of chapters of the project and their metadata. */
  chapters: ChapterResponse[];
  /** List of pronunciation dictionary versions of the project and their metadata. */
  pronunciationDictionaryVersions: PronunciationDictionaryVersionResponseModel[];
  /** List of pronunciation dictionary locators. */
  pronunciationDictionaryLocators: PronunciationDictionaryLocatorResponseModel[];
  /** Whether text normalization is applied to the project. */
  applyTextNormalization: ProjectExtendedResponseApplyTextNormalization;
  /** Experimental features for the project. */
  experimental?: Record<string, unknown>;
  /** List of uploaded assets e.g. videos, audios. */
  assets: ProjectExtendedResponseAssetsItem[];
  /** List of configured project voices. */
  voices: ProjectVoiceResponseModel[];
  /** List of voices used by the project. */
  baseVoices?: Voice[];
  /** The ElevenReader data if the book was published. */
  publishingRead?: DirectPublishingReadResponseModel;
  /** The default title voice ID. */
  defaultTitleVoiceId?: string;
  /** The default paragraph voice ID. */
  defaultParagraphVoiceId?: string;
}
/**
 * zurg schema for the ProjectExtendedResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectExtendedResponse: core.serialization.Schema<any, ProjectExtendedResponse> =
  core.serialization.object({
    projectId: core.serialization.property('project_id', core.serialization.string()),
    name: core.serialization.string(),
    createDateUnix: core.serialization.property('create_date_unix', core.serialization.number()),
    createdByUserId: core.serialization.property(
      'created_by_user_id',
      core.serialization.string().optional(),
    ),
    defaultTitleVoiceRefId: core.serialization.property(
      'default_title_voice_ref_id',
      core.serialization.string(),
    ),
    defaultParagraphVoiceRefId: core.serialization.property(
      'default_paragraph_voice_ref_id',
      core.serialization.string(),
    ),
    defaultModelId: core.serialization.property('default_model_id', core.serialization.string()),
    lastConversionDateUnix: core.serialization.property(
      'last_conversion_date_unix',
      core.serialization.number().optional(),
    ),
    canBeDownloaded: core.serialization.property('can_be_downloaded', core.serialization.boolean()),
    title: core.serialization.string().optional(),
    author: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
    genres: core.serialization.list(core.serialization.string()).optional(),
    coverImageUrl: core.serialization.property(
      'cover_image_url',
      core.serialization.string().optional(),
    ),
    targetAudience: core.serialization.property(
      'target_audience',
      core.serialization.lazy(() => projectExtendedResponseTargetAudience).optional(),
    ),
    language: core.serialization.string().optional(),
    contentType: core.serialization.property(
      'content_type',
      core.serialization.string().optional(),
    ),
    originalPublicationDate: core.serialization.property(
      'original_publication_date',
      core.serialization.string().optional(),
    ),
    matureContent: core.serialization.property(
      'mature_content',
      core.serialization.boolean().optional(),
    ),
    isbnNumber: core.serialization.property('isbn_number', core.serialization.string().optional()),
    volumeNormalization: core.serialization.property(
      'volume_normalization',
      core.serialization.boolean(),
    ),
    state: core.serialization.lazy(() => projectState),
    accessLevel: core.serialization.property(
      'access_level',
      core.serialization.lazy(() => projectExtendedResponseAccessLevel),
    ),
    fiction: core.serialization.lazy(() => projectExtendedResponseFiction).optional(),
    qualityCheckOn: core.serialization.property('quality_check_on', core.serialization.boolean()),
    qualityCheckOnWhenBulkConvert: core.serialization.property(
      'quality_check_on_when_bulk_convert',
      core.serialization.boolean(),
    ),
    creationMeta: core.serialization.property(
      'creation_meta',
      core.serialization.lazy(() => projectCreationMetaResponseModel).optional(),
    ),
    sourceType: core.serialization.property(
      'source_type',
      core.serialization.lazy(() => projectExtendedResponseSourceType).optional(),
    ),
    chaptersEnabled: core.serialization.property(
      'chapters_enabled',
      core.serialization.boolean().optional(),
    ),
    captionsEnabled: core.serialization.property(
      'captions_enabled',
      core.serialization.boolean().optional(),
    ),
    captionStyle: core.serialization.property(
      'caption_style',
      core.serialization.lazy(() => captionStyleModel).optional(),
    ),
    captionStyleTemplateOverrides: core.serialization.property(
      'caption_style_template_overrides',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => captionStyleModel),
        )
        .optional(),
    ),
    publicShareId: core.serialization.property(
      'public_share_id',
      core.serialization.string().optional(),
    ),
    aspectRatio: core.serialization.property(
      'aspect_ratio',
      core.serialization.lazy(() => projectExtendedResponseAspectRatio).optional(),
    ),
    agentSettings: core.serialization.property(
      'agent_settings',
      core.serialization.lazy(() => studioAgentSettingsModel).optional(),
    ),
    qualityPreset: core.serialization.property(
      'quality_preset',
      core.serialization.lazy(() => qualityPresetType),
    ),
    chapters: core.serialization.list(core.serialization.lazy(() => chapterResponse)),
    pronunciationDictionaryVersions: core.serialization.property(
      'pronunciation_dictionary_versions',
      core.serialization.list(
        core.serialization.lazy(() => pronunciationDictionaryVersionResponseModel),
      ),
    ),
    pronunciationDictionaryLocators: core.serialization.property(
      'pronunciation_dictionary_locators',
      core.serialization.list(
        core.serialization.lazy(() => pronunciationDictionaryLocatorResponseModel),
      ),
    ),
    applyTextNormalization: core.serialization.property(
      'apply_text_normalization',
      core.serialization.lazy(() => projectExtendedResponseApplyTextNormalization),
    ),
    experimental: core.serialization
      .record(core.serialization.string(), core.serialization.unknown())
      .optional(),
    assets: core.serialization.list(
      core.serialization.lazy(() => projectExtendedResponseAssetsItem),
    ),
    voices: core.serialization.list(core.serialization.lazy(() => projectVoiceResponseModel)),
    baseVoices: core.serialization.property(
      'base_voices',
      core.serialization.list(core.serialization.lazy(() => voice)).optional(),
    ),
    publishingRead: core.serialization.property(
      'publishing_read',
      core.serialization.lazy(() => directPublishingReadResponseModel).optional(),
    ),
    defaultTitleVoiceId: core.serialization.property(
      'default_title_voice_id',
      core.serialization.string().optional(),
    ),
    defaultParagraphVoiceId: core.serialization.property(
      'default_paragraph_voice_id',
      core.serialization.string().optional(),
    ),
  });
export const projectExtendedResponseResponse = projectExtendedResponse;
export const projectExtendedResponseRequest = projectExtendedResponse;
