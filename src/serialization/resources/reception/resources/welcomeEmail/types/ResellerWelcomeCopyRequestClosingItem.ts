import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerWelcomeCopyRequestClosingItemRequest,
  resellerWelcomeCopyRequestClosingItemResponse,
} from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestClosingItem';
import type { PlaceholderBlock as _PlaceholderBlock } from '../../../../../types/PlaceholderBlock';
import type { TextBlock as _TextBlock } from '../../../../../types/TextBlock';

export const ResellerWelcomeCopyRequestClosingItem: core.serialization.Schema<
  ResellerWelcomeCopyRequestClosingItem.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequestClosingItem
> = resellerWelcomeCopyRequestClosingItemResponse;

export declare namespace ResellerWelcomeCopyRequestClosingItem {
  export type Raw =
    | ResellerWelcomeCopyRequestClosingItem.Text
    | ResellerWelcomeCopyRequestClosingItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
