import * as core from '../../../../core';

export interface BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost {
  /** The name that identifies this voice. This will be displayed in the dropdown of the website. */
  newName: string;
  bookmarked?: boolean;
}
/**
 * zurg schema for the BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost: core.serialization.Schema<
  any,
  BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost
> = core.serialization.object({
  newName: core.serialization.property('new_name', core.serialization.string()),
  bookmarked: core.serialization.boolean().optional(),
});
export const bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostResponse =
  bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost;
export const bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostRequest =
  bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost;
