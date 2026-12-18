import * as core from '../../core';

export interface AvatarContextResponseModel {
  /** The ID of the avatar. */
  avatarId?: string;
  /** The ID of the avatar style. */
  avatarStyleId?: string;
  /** The name of the avatar. */
  avatarName?: string;
  /** The name of the avatar style. */
  avatarStyleName?: string;
}
/**
 * zurg schema for the AvatarContextResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const avatarContextResponseModel: core.serialization.Schema<
  any,
  AvatarContextResponseModel
> = core.serialization.object({
  avatarId: core.serialization.property('avatar_id', core.serialization.string().optional()),
  avatarStyleId: core.serialization.property(
    'avatar_style_id',
    core.serialization.string().optional(),
  ),
  avatarName: core.serialization.property('avatar_name', core.serialization.string().optional()),
  avatarStyleName: core.serialization.property(
    'avatar_style_name',
    core.serialization.string().optional(),
  ),
});
export const avatarContextResponseModelResponse = avatarContextResponseModel;
export const avatarContextResponseModelRequest = avatarContextResponseModel;
