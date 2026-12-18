import * as core from '../../../../core';

export interface BodyCheckWatermarkV1ContentProvenanceWatermarkPost {
  /** Audio file to check for an embedded watermark. */
  file: core.file.Uploadable;
  /** Watermark decoder version. Defaults to latest. */
  version?: string;
}
/**
 * zurg schema for the BodyCheckWatermarkV1ContentProvenanceWatermarkPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCheckWatermarkV1ContentProvenanceWatermarkPost: core.serialization.Schema<
  any,
  BodyCheckWatermarkV1ContentProvenanceWatermarkPost
> = core.serialization.object({
  file: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  version: core.serialization.string().optional(),
});
export const bodyCheckWatermarkV1ContentProvenanceWatermarkPostResponse =
  bodyCheckWatermarkV1ContentProvenanceWatermarkPost;
export const bodyCheckWatermarkV1ContentProvenanceWatermarkPostRequest =
  bodyCheckWatermarkV1ContentProvenanceWatermarkPost;
