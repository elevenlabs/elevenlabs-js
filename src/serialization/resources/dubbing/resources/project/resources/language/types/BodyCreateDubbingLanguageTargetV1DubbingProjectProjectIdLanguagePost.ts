import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostRequest,
  bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostResponse,
} from '../../../../../../../../api/resources/dubbing/resources/project/resources/language/types/BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost';
import type { DubbingVoiceSettings } from '../../../../../../../types/DubbingVoiceSettings';

export const BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost: core.serialization.Schema<
  BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost.Raw,
  ElevenLabs.dubbing.project.language.BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost
> = bodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePostResponse;

export declare namespace BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost {
  export interface Raw {
    target_language: string;
    voice_settings?: DubbingVoiceSettings.Raw | null;
    translations?: Record<string, string> | null;
  }
}
