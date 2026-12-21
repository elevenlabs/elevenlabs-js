import * as core from '../../core';

export interface ImageAvatar {
  /** The URL of the avatar */
  url?: string;
}
/**
 * zurg schema for the ImageAvatar model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const imageAvatar: core.serialization.Schema<any, ImageAvatar> = core.serialization.object({
  url: core.serialization.string().optional(),
});
export const imageAvatarResponse = imageAvatar;
export const imageAvatarRequest = imageAvatar;
