import * as core from '../../../../core';

export interface BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost {
  /** URL of the page to extract content from. */
  url: string;
  /** Author used in the player and inserted at the start of the uploaded article. If not provided, the default author set in the Player settings is used. */
  author?: string;
  /** Title used in the player and inserted at the top of the uploaded article. If not provided, the default title set in the Player settings is used. */
  title?: string;
}
/**
 * zurg schema for the BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost: core.serialization.Schema<
  any,
  BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost
> = core.serialization.object({
  url: core.serialization.string(),
  author: core.serialization.string().optional(),
  title: core.serialization.string().optional(),
});
export const bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostResponse =
  bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost;
export const bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest =
  bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost;
