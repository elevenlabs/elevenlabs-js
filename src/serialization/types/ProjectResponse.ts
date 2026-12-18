import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectResponseRequest, projectResponseResponse } from '../../api/types/ProjectResponse';
import type { CaptionStyleModel } from './CaptionStyleModel';
import type { ProjectCreationMetaResponseModel } from './ProjectCreationMetaResponseModel';
import type { ProjectResponseAccessLevel } from './ProjectResponseAccessLevel';
import type { ProjectResponseAspectRatio } from './ProjectResponseAspectRatio';
import type { ProjectResponseFiction } from './ProjectResponseFiction';
import type { ProjectResponseSourceType } from './ProjectResponseSourceType';
import type { ProjectResponseTargetAudience } from './ProjectResponseTargetAudience';
import type { ProjectState } from './ProjectState';
import type { StudioAgentSettingsModel } from './StudioAgentSettingsModel';

export const ProjectResponse: core.serialization.Schema<
  ProjectResponse.Raw,
  ElevenLabs.ProjectResponse
> = projectResponseResponse;

export declare namespace ProjectResponse {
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
    target_audience?: ProjectResponseTargetAudience.Raw | null;
    language?: string | null;
    content_type?: string | null;
    original_publication_date?: string | null;
    mature_content?: boolean | null;
    isbn_number?: string | null;
    volume_normalization: boolean;
    state: ProjectState.Raw;
    access_level: ProjectResponseAccessLevel.Raw;
    fiction?: ProjectResponseFiction.Raw | null;
    quality_check_on: boolean;
    quality_check_on_when_bulk_convert: boolean;
    creation_meta?: ProjectCreationMetaResponseModel.Raw | null;
    source_type?: ProjectResponseSourceType.Raw | null;
    chapters_enabled?: boolean | null;
    captions_enabled?: boolean | null;
    caption_style?: CaptionStyleModel.Raw | null;
    caption_style_template_overrides?: Record<string, CaptionStyleModel.Raw> | null;
    public_share_id?: string | null;
    aspect_ratio?: ProjectResponseAspectRatio.Raw | null;
    agent_settings?: StudioAgentSettingsModel.Raw | null;
    default_title_voice_id?: string | null;
    default_paragraph_voice_id?: string | null;
  }
}
