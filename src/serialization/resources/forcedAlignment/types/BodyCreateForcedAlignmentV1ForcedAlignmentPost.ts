import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreateForcedAlignmentV1ForcedAlignmentPostRequest,
  bodyCreateForcedAlignmentV1ForcedAlignmentPostResponse,
} from '../../../../api/resources/forcedAlignment/types/BodyCreateForcedAlignmentV1ForcedAlignmentPost';

export const BodyCreateForcedAlignmentV1ForcedAlignmentPost: core.serialization.Schema<
  BodyCreateForcedAlignmentV1ForcedAlignmentPost.Raw,
  ElevenLabs.forcedAlignment.BodyCreateForcedAlignmentV1ForcedAlignmentPost
> = bodyCreateForcedAlignmentV1ForcedAlignmentPostResponse;

export declare namespace BodyCreateForcedAlignmentV1ForcedAlignmentPost {
  export interface Raw {
    file: core.file.Uploadable;
    text: string;
  }
}
