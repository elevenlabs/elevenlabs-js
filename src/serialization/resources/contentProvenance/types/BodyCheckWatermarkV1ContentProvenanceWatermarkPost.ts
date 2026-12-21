import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCheckWatermarkV1ContentProvenanceWatermarkPostRequest,
  bodyCheckWatermarkV1ContentProvenanceWatermarkPostResponse,
} from '../../../../api/resources/contentProvenance/types/BodyCheckWatermarkV1ContentProvenanceWatermarkPost';

export const BodyCheckWatermarkV1ContentProvenanceWatermarkPost: core.serialization.Schema<
  BodyCheckWatermarkV1ContentProvenanceWatermarkPost.Raw,
  ElevenLabs.contentProvenance.BodyCheckWatermarkV1ContentProvenanceWatermarkPost
> = bodyCheckWatermarkV1ContentProvenanceWatermarkPostResponse;

export declare namespace BodyCheckWatermarkV1ContentProvenanceWatermarkPost {
  export interface Raw {
    file: core.file.Uploadable;
    version?: string | null;
  }
}
