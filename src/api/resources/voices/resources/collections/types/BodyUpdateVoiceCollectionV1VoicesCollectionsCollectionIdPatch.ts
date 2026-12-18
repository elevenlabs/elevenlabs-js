import * as core from '../../../../../../core';

export interface BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch {
  /** Title of the collection to create/update. */
  title?: string;
  /** Icon of the collection to create/update. */
  icon?: string;
}
/**
 * zurg schema for the BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch: core.serialization.Schema<
  any,
  BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch
> = core.serialization.object({
  title: core.serialization.string().optional(),
  icon: core.serialization.string().optional(),
});
export const bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchResponse =
  bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch;
export const bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchRequest =
  bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch;
