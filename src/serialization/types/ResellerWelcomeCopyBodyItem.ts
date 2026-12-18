import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeCopyBodyItemRequest,
  resellerWelcomeCopyBodyItemResponse,
} from '../../api/types/ResellerWelcomeCopyBodyItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const ResellerWelcomeCopyBodyItem: core.serialization.Schema<
  ResellerWelcomeCopyBodyItem.Raw,
  ElevenLabs.ResellerWelcomeCopyBodyItem
> = resellerWelcomeCopyBodyItemResponse;

export declare namespace ResellerWelcomeCopyBodyItem {
  export type Raw = ResellerWelcomeCopyBodyItem.Text | ResellerWelcomeCopyBodyItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
