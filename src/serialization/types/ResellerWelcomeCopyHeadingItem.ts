import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeCopyHeadingItemRequest,
  resellerWelcomeCopyHeadingItemResponse,
} from '../../api/types/ResellerWelcomeCopyHeadingItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const ResellerWelcomeCopyHeadingItem: core.serialization.Schema<
  ResellerWelcomeCopyHeadingItem.Raw,
  ElevenLabs.ResellerWelcomeCopyHeadingItem
> = resellerWelcomeCopyHeadingItemResponse;

export declare namespace ResellerWelcomeCopyHeadingItem {
  export type Raw =
    | ResellerWelcomeCopyHeadingItem.Text
    | ResellerWelcomeCopyHeadingItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
