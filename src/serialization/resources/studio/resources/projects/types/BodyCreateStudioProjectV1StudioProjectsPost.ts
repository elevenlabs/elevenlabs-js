import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyCreateStudioProjectV1StudioProjectsPostRequest,
  bodyCreateStudioProjectV1StudioProjectsPostResponse,
} from '../../../../../../api/resources/studio/resources/projects/types/BodyCreateStudioProjectV1StudioProjectsPost';
import type { QualityPresetType } from '../../../../../types/QualityPresetType';
import type { CreateProjectsRequestApplyTextNormalization } from './CreateProjectsRequestApplyTextNormalization';
import type { CreateProjectsRequestFiction } from './CreateProjectsRequestFiction';
import type { CreateProjectsRequestSourceType } from './CreateProjectsRequestSourceType';
import type { CreateProjectsRequestTargetAudience } from './CreateProjectsRequestTargetAudience';

export const BodyCreateStudioProjectV1StudioProjectsPost: core.serialization.Schema<
  BodyCreateStudioProjectV1StudioProjectsPost.Raw,
  ElevenLabs.studio.projects.BodyCreateStudioProjectV1StudioProjectsPost
> = bodyCreateStudioProjectV1StudioProjectsPostResponse;

export declare namespace BodyCreateStudioProjectV1StudioProjectsPost {
  export interface Raw {
    name: string;
    default_title_voice_id?: string | null;
    default_paragraph_voice_id?: string | null;
    default_model_id?: string | null;
    from_url?: string | null;
    from_document?: core.file.Uploadable | null;
    from_content_json?: string | null;
    quality_preset?: QualityPresetType.Raw | null;
    title?: string | null;
    author?: string | null;
    description?: string | null;
    genres?: string[] | null;
    target_audience?: CreateProjectsRequestTargetAudience.Raw | null;
    language?: string | null;
    content_type?: string | null;
    original_publication_date?: string | null;
    mature_content?: boolean | null;
    isbn_number?: string | null;
    acx_volume_normalization?: boolean | null;
    volume_normalization?: boolean | null;
    pronunciation_dictionary_locators?: string[] | null;
    callback_url?: string | null;
    fiction?: CreateProjectsRequestFiction.Raw | null;
    apply_text_normalization?: CreateProjectsRequestApplyTextNormalization.Raw | null;
    auto_convert?: boolean | null;
    auto_assign_voices?: boolean | null;
    source_type?: CreateProjectsRequestSourceType.Raw | null;
    voice_settings?: string[] | null;
    create_publishing_read?: boolean | null;
  }
}
