import * as core from '../../../../../../core';

export interface BodyEditPvcVoiceV1VoicesPvcVoiceIdPost {
  /** The name that identifies this voice. This will be displayed in the dropdown of the website. */
  name?: string;
  /** Language used in the samples. */
  language?: string;
  /** Description to use for the created voice. */
  description?: string;
  /** Labels for the voice. Keys can be language, accent, gender, or age. */
  labels?: Record<string, string>;
}
/**
 * zurg schema for the BodyEditPvcVoiceV1VoicesPvcVoiceIdPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyEditPvcVoiceV1VoicesPvcVoiceIdPost: core.serialization.Schema<
  any,
  BodyEditPvcVoiceV1VoicesPvcVoiceIdPost
> = core.serialization.object({
  name: core.serialization.string().optional(),
  language: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  labels: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
});
export const bodyEditPvcVoiceV1VoicesPvcVoiceIdPostResponse =
  bodyEditPvcVoiceV1VoicesPvcVoiceIdPost;
export const bodyEditPvcVoiceV1VoicesPvcVoiceIdPostRequest = bodyEditPvcVoiceV1VoicesPvcVoiceIdPost;
