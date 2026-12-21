import * as core from '../../core';
import { OrbAvatar as _OrbAvatar, orbAvatar } from './OrbAvatar';
import { UrlAvatar as _UrlAvatar, urlAvatar } from './UrlAvatar';
import { ImageAvatar as _ImageAvatar, imageAvatar } from './ImageAvatar';

/**
 * The avatar of the widget
 */
export type WidgetConfigResponseAvatar =
  | WidgetConfigResponseAvatar.Orb
  | WidgetConfigResponseAvatar.Url
  | WidgetConfigResponseAvatar.Image;

export namespace WidgetConfigResponseAvatar {
  export interface Orb extends _OrbAvatar {
    type: 'orb';
  }
  export interface Url extends _UrlAvatar {
    type: 'url';
  }
  export interface Image extends _ImageAvatar {
    type: 'image';
  }
}

export const widgetConfigResponseAvatar: core.serialization.Schema<
  any,
  WidgetConfigResponseAvatar
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  orb: core.serialization.lazyObject(
    () => orbAvatar as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  url: core.serialization.lazyObject(
    () => urlAvatar as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  image: core.serialization.lazyObject(
    () => imageAvatar as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const widgetConfigResponseAvatarResponse = widgetConfigResponseAvatar;
export const widgetConfigResponseAvatarRequest = widgetConfigResponseAvatar;
