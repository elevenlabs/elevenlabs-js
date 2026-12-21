import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeCopyCtaLabelItemRequest,
  resellerWelcomeCopyCtaLabelItemResponse,
} from '../../api/types/ResellerWelcomeCopyCtaLabelItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const ResellerWelcomeCopyCtaLabelItem: core.serialization.Schema<
  ResellerWelcomeCopyCtaLabelItem.Raw,
  ElevenLabs.ResellerWelcomeCopyCtaLabelItem
> = resellerWelcomeCopyCtaLabelItemResponse;

export declare namespace ResellerWelcomeCopyCtaLabelItem {
  export type Raw =
    | ResellerWelcomeCopyCtaLabelItem.Text
    | ResellerWelcomeCopyCtaLabelItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
