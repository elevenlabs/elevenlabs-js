import * as core from '../../core';

export interface UrlAvatar {
  /** The custom URL of the avatar */
  customUrl?: string;
}
/**
 * zurg schema for the UrlAvatar model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const urlAvatar: core.serialization.Schema<any, UrlAvatar> = core.serialization.object({
  customUrl: core.serialization.property('custom_url', core.serialization.string().optional()),
});
export const urlAvatarResponse = urlAvatar;
export const urlAvatarRequest = urlAvatar;
