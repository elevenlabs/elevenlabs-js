import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeCopyIntroItemRequest,
  resellerWelcomeCopyIntroItemResponse,
} from '../../api/types/ResellerWelcomeCopyIntroItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const ResellerWelcomeCopyIntroItem: core.serialization.Schema<
  ResellerWelcomeCopyIntroItem.Raw,
  ElevenLabs.ResellerWelcomeCopyIntroItem
> = resellerWelcomeCopyIntroItemResponse;

export declare namespace ResellerWelcomeCopyIntroItem {
  export type Raw = ResellerWelcomeCopyIntroItem.Text | ResellerWelcomeCopyIntroItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
