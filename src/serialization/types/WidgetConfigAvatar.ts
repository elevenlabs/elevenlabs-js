import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  widgetConfigAvatarRequest,
  widgetConfigAvatarResponse,
} from '../../api/types/WidgetConfigAvatar';
import type { ImageAvatar as _ImageAvatar } from './ImageAvatar';
import type { OrbAvatar as _OrbAvatar } from './OrbAvatar';
import type { UrlAvatar as _UrlAvatar } from './UrlAvatar';

export const WidgetConfigAvatar: core.serialization.Schema<
  WidgetConfigAvatar.Raw,
  ElevenLabs.WidgetConfigAvatar
> = widgetConfigAvatarResponse;

export declare namespace WidgetConfigAvatar {
  export type Raw = WidgetConfigAvatar.Orb | WidgetConfigAvatar.Url | WidgetConfigAvatar.Image;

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
