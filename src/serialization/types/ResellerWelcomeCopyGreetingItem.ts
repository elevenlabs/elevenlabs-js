import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeCopyGreetingItemRequest,
  resellerWelcomeCopyGreetingItemResponse,
} from '../../api/types/ResellerWelcomeCopyGreetingItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const ResellerWelcomeCopyGreetingItem: core.serialization.Schema<
  ResellerWelcomeCopyGreetingItem.Raw,
  ElevenLabs.ResellerWelcomeCopyGreetingItem
> = resellerWelcomeCopyGreetingItemResponse;

export declare namespace ResellerWelcomeCopyGreetingItem {
  export type Raw =
    | ResellerWelcomeCopyGreetingItem.Text
    | ResellerWelcomeCopyGreetingItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
