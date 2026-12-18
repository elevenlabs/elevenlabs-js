import * as core from '../../../../core';

export interface BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost {
  /** Either txt or HTML input file containing the article content. HTML should be formatted as follows '&lt;html&gt;&lt;body&gt;&lt;div&gt;&lt;p&gt;Your content&lt;/p&gt;&lt;h5&gt;More of your content&lt;/h5&gt;&lt;p&gt;Some more of your content&lt;/p&gt;&lt;/div&gt;&lt;/body&gt;&lt;/html&gt;' */
  file?: core.file.Uploadable;
  /** Whether to auto convert the project to audio or not. */
  autoConvert?: boolean;
  /** Whether to auto publish the new project snapshot after it's converted. */
  autoPublish?: boolean;
}
/**
 * zurg schema for the BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost: core.serialization.Schema<
  any,
  BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost
> = core.serialization.object({
  file: (
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >
  ).optional(),
  autoConvert: core.serialization.property('auto_convert', core.serialization.boolean().optional()),
  autoPublish: core.serialization.property('auto_publish', core.serialization.boolean().optional()),
});
export const bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostResponse =
  bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost;
export const bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest =
  bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost;
