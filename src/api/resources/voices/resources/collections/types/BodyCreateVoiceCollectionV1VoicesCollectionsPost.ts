import * as core from '../../../../../../core';

export interface BodyCreateVoiceCollectionV1VoicesCollectionsPost {
  /** Title of the collection to create/update. */
  title: string;
  /** Icon of the collection to create/update. */
  icon: string;
}
/**
 * zurg schema for the BodyCreateVoiceCollectionV1VoicesCollectionsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateVoiceCollectionV1VoicesCollectionsPost: core.serialization.Schema<
  any,
  BodyCreateVoiceCollectionV1VoicesCollectionsPost
> = core.serialization.object({
  title: core.serialization.string(),
  icon: core.serialization.string(),
});
export const bodyCreateVoiceCollectionV1VoicesCollectionsPostResponse =
  bodyCreateVoiceCollectionV1VoicesCollectionsPost;
export const bodyCreateVoiceCollectionV1VoicesCollectionsPostRequest =
  bodyCreateVoiceCollectionV1VoicesCollectionsPost;
