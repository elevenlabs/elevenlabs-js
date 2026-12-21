import * as core from '../../../../../../core';

export interface BodyUpdateStudioProjectV1StudioProjectsProjectIdPost {
  /** The name of the Studio project, used for identification only. */
  name: string;
  /** The voice_id that corresponds to the default voice used for new titles. */
  defaultTitleVoiceId: string;
  /** The voice_id that corresponds to the default voice used for new paragraphs. */
  defaultParagraphVoiceId: string;
  /** An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download. */
  title?: string;
  /** An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download. */
  author?: string;
  /** An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download. */
  isbnNumber?: string;
  /** When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements */
  volumeNormalization?: boolean;
}
/**
 * zurg schema for the BodyUpdateStudioProjectV1StudioProjectsProjectIdPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateStudioProjectV1StudioProjectsProjectIdPost: core.serialization.Schema<
  any,
  BodyUpdateStudioProjectV1StudioProjectsProjectIdPost
> = core.serialization.object({
  name: core.serialization.string(),
  defaultTitleVoiceId: core.serialization.property(
    'default_title_voice_id',
    core.serialization.string(),
  ),
  defaultParagraphVoiceId: core.serialization.property(
    'default_paragraph_voice_id',
    core.serialization.string(),
  ),
  title: core.serialization.string().optional(),
  author: core.serialization.string().optional(),
  isbnNumber: core.serialization.property('isbn_number', core.serialization.string().optional()),
  volumeNormalization: core.serialization.property(
    'volume_normalization',
    core.serialization.boolean().optional(),
  ),
});
export const bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse =
  bodyUpdateStudioProjectV1StudioProjectsProjectIdPost;
export const bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest =
  bodyUpdateStudioProjectV1StudioProjectsProjectIdPost;
