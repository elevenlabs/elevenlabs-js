import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerWelcomeCopyRequestHeadingItemRequest,
  resellerWelcomeCopyRequestHeadingItemResponse,
} from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestHeadingItem';
import type { PlaceholderBlock as _PlaceholderBlock } from '../../../../../types/PlaceholderBlock';
import type { TextBlock as _TextBlock } from '../../../../../types/TextBlock';

export const ResellerWelcomeCopyRequestHeadingItem: core.serialization.Schema<
  ResellerWelcomeCopyRequestHeadingItem.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequestHeadingItem
> = resellerWelcomeCopyRequestHeadingItemResponse;

export declare namespace ResellerWelcomeCopyRequestHeadingItem {
  export type Raw =
    | ResellerWelcomeCopyRequestHeadingItem.Text
    | ResellerWelcomeCopyRequestHeadingItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
