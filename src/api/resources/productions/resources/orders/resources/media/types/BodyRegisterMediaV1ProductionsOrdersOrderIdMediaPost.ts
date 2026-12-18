import * as core from '../../../../../../../../core';

export interface BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost {
  /** The language code of the media content (e.g. 'en', 'es-ES'). Must be a supported source language for some order item kind. */
  declaredLanguage: string;
  /** The media file to upload. Mutually exclusive with media_url. */
  media?: core.file.Uploadable;
  /** A URL to fetch the media file from. Mutually exclusive with media. */
  mediaUrl?: string;
  /** The filename for URL-sourced media (e.g. 'example.mp4'). Required when using media_url. */
  mediaUrlFilename?: string;
  /** The MIME type for URL-sourced media (e.g. 'video/mp4'). Required when using media_url. */
  mediaUrlContentType?: string;
}
/**
 * zurg schema for the BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost: core.serialization.Schema<
  any,
  BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost
> = core.serialization.object({
  declaredLanguage: core.serialization.property('declared_language', core.serialization.string()),
  media: (
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >
  ).optional(),
  mediaUrl: core.serialization.property('media_url', core.serialization.string().optional()),
  mediaUrlFilename: core.serialization.property(
    'media_url_filename',
    core.serialization.string().optional(),
  ),
  mediaUrlContentType: core.serialization.property(
    'media_url_content_type',
    core.serialization.string().optional(),
  ),
});
export const bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostResponse =
  bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost;
export const bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPostRequest =
  bodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost;
