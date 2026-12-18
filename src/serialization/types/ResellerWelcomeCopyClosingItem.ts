import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeCopyClosingItemRequest,
  resellerWelcomeCopyClosingItemResponse,
} from '../../api/types/ResellerWelcomeCopyClosingItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const ResellerWelcomeCopyClosingItem: core.serialization.Schema<
  ResellerWelcomeCopyClosingItem.Raw,
  ElevenLabs.ResellerWelcomeCopyClosingItem
> = resellerWelcomeCopyClosingItemResponse;

export declare namespace ResellerWelcomeCopyClosingItem {
  export type Raw =
    | ResellerWelcomeCopyClosingItem.Text
    | ResellerWelcomeCopyClosingItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
