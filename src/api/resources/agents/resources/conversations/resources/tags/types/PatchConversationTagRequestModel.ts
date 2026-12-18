import * as core from '../../../../../../../../core';

export interface PatchConversationTagRequestModel {
  /** If provided, replaces the tag title. Omit to leave unchanged. */
  title?: string;
  /** If provided, replaces the tag description. Omit to leave unchanged. */
  description?: string;
}
/**
 * zurg schema for the PatchConversationTagRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const patchConversationTagRequestModel: core.serialization.Schema<
  any,
  PatchConversationTagRequestModel
> = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
});
export const patchConversationTagRequestModelResponse = patchConversationTagRequestModel;
export const patchConversationTagRequestModelRequest = patchConversationTagRequestModel;
