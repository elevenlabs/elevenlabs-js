import * as core from '../../core';

export interface OrbAvatar {
  /** The first color of the avatar */
  color1?: string;
  /** The second color of the avatar */
  color2?: string;
}
/**
 * zurg schema for the OrbAvatar model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const orbAvatar: core.serialization.Schema<any, OrbAvatar> = core.serialization.object({
  color1: core.serialization.property('color_1', core.serialization.string().optional()),
  color2: core.serialization.property('color_2', core.serialization.string().optional()),
});
export const orbAvatarResponse = orbAvatar;
export const orbAvatarRequest = orbAvatar;
