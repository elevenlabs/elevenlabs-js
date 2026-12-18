import type * as ElevenLabs from '../../../../../../../../../../api';
import * as core from '../../../../../../../../../../core';
import {
  dubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostRequest,
  targetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostResponse,
} from '../../../../../../../../../../api/resources/dubbing/resources/project/resources/language/resources/transcript/types/BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost';

export const BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost: core.serialization.Schema<
  BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost.Raw,
  ElevenLabs.dubbing.project.language.transcript.BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost
> = targetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostResponse;

export declare namespace BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost {
  export interface Raw {
    segment_ids?: string[] | null;
  }
}
