import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetConfigResponseAvatarRequest,
  widgetConfigResponseAvatarResponse,
} from '../../api/types/WidgetConfigResponseAvatar';
import type { ImageAvatar as _ImageAvatar } from './ImageAvatar';
import type { OrbAvatar as _OrbAvatar } from './OrbAvatar';
import type { UrlAvatar as _UrlAvatar } from './UrlAvatar';

export const WidgetConfigResponseAvatar: core.serialization.Schema<
  WidgetConfigResponseAvatar.Raw,
  ElevenLabs.WidgetConfigResponseAvatar
> = widgetConfigResponseAvatarResponse;

export declare namespace WidgetConfigResponseAvatar {
  export type Raw =
    | WidgetConfigResponseAvatar.Orb
    | WidgetConfigResponseAvatar.Url
    | WidgetConfigResponseAvatar.Image;

  export interface Orb extends _OrbAvatar.Raw {
    type: 'orb';
  }
  export interface Url extends _UrlAvatar.Raw {
    type: 'url';
  }
  export interface Image extends _ImageAvatar.Raw {
    type: 'image';
  }
}
