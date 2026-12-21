import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectExtendedResponseRequest,
  projectExtendedResponseResponse,
} from '../../api/types/ProjectExtendedResponse';
import type { CaptionStyleModel } from './CaptionStyleModel';
import type { ChapterResponse } from './ChapterResponse';
import type { DirectPublishingReadResponseModel } from './DirectPublishingReadResponseModel';
import type { ProjectCreationMetaResponseModel } from './ProjectCreationMetaResponseModel';
import type { ProjectExtendedResponseAccessLevel } from './ProjectExtendedResponseAccessLevel';
import type { ProjectExtendedResponseApplyTextNormalization } from './ProjectExtendedResponseApplyTextNormalization';
import type { ProjectExtendedResponseAspectRatio } from './ProjectExtendedResponseAspectRatio';
import type { ProjectExtendedResponseAssetsItem } from './ProjectExtendedResponseAssetsItem';
import type { ProjectExtendedResponseFiction } from './ProjectExtendedResponseFiction';
import type { ProjectExtendedResponseSourceType } from './ProjectExtendedResponseSourceType';
import type { ProjectExtendedResponseTargetAudience } from './ProjectExtendedResponseTargetAudience';
import type { ProjectState } from './ProjectState';
import type { ProjectVoiceResponseModel } from './ProjectVoiceResponseModel';
import type { PronunciationDictionaryLocatorResponseModel } from './PronunciationDictionaryLocatorResponseModel';
import type { PronunciationDictionaryVersionResponseModel } from './PronunciationDictionaryVersionResponseModel';
import type { QualityPresetType } from './QualityPresetType';
import type { StudioAgentSettingsModel } from './StudioAgentSettingsModel';
import type { Voice } from './Voice';

export const ProjectExtendedResponse: core.serialization.Schema<
  ProjectExtendedResponse.Raw,
  ElevenLabs.ProjectExtendedResponse
> = projectExtendedResponseResponse;

export declare namespace ProjectExtendedResponse {
  export interface Raw {
    project_id: string;
    name: string;
    create_date_unix: number;
    created_by_user_id: string | null;
    default_title_voice_ref_id: string;
    default_paragraph_voice_ref_id: string;
    default_model_id: string;
    last_conversion_date_unix?: number | null;
    can_be_downloaded: boolean;
    title?: string | null;
    author?: string | null;
    description?: string | null;
    genres?: string[] | null;
    cover_image_url?: string | null;
    target_audience?: ProjectExtendedResponseTargetAudience.Raw | null;
    language?: string | null;
    content_type?: string | null;
    original_publication_date?: string | null;
    mature_content?: boolean | null;
    isbn_number?: string | null;
    volume_normalization: boolean;
    state: ProjectState.Raw;
    access_level: ProjectExtendedResponseAccessLevel.Raw;
    fiction?: ProjectExtendedResponseFiction.Raw | null;
    quality_check_on: boolean;
    quality_check_on_when_bulk_convert: boolean;
    creation_meta?: ProjectCreationMetaResponseModel.Raw | null;
    source_type?: ProjectExtendedResponseSourceType.Raw | null;
    chapters_enabled?: boolean | null;
    captions_enabled?: boolean | null;
    caption_style?: CaptionStyleModel.Raw | null;
    caption_style_template_overrides?: Record<string, CaptionStyleModel.Raw> | null;
    public_share_id?: string | null;
    aspect_ratio?: ProjectExtendedResponseAspectRatio.Raw | null;
    agent_settings?: StudioAgentSettingsModel.Raw | null;
    quality_preset: QualityPresetType.Raw;
    chapters: ChapterResponse.Raw[];
    pronunciation_dictionary_versions: PronunciationDictionaryVersionResponseModel.Raw[];
    pronunciation_dictionary_locators: PronunciationDictionaryLocatorResponseModel.Raw[];
    apply_text_normalization: ProjectExtendedResponseApplyTextNormalization.Raw;
    experimental?: Record<string, unknown> | null;
    assets: ProjectExtendedResponseAssetsItem.Raw[];
    voices: ProjectVoiceResponseModel.Raw[];
    base_voices?: Voice.Raw[] | null;
    publishing_read?: DirectPublishingReadResponseModel.Raw | null;
    default_title_voice_id?: string | null;
    default_paragraph_voice_id?: string | null;
  }
}
