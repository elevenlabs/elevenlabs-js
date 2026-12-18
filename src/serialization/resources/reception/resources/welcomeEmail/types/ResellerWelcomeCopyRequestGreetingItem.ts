import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerWelcomeCopyRequestGreetingItemRequest,
  resellerWelcomeCopyRequestGreetingItemResponse,
} from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestGreetingItem';
import type { PlaceholderBlock as _PlaceholderBlock } from '../../../../../types/PlaceholderBlock';
import type { TextBlock as _TextBlock } from '../../../../../types/TextBlock';

export const ResellerWelcomeCopyRequestGreetingItem: core.serialization.Schema<
  ResellerWelcomeCopyRequestGreetingItem.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequestGreetingItem
> = resellerWelcomeCopyRequestGreetingItemResponse;

export declare namespace ResellerWelcomeCopyRequestGreetingItem {
  export type Raw =
    | ResellerWelcomeCopyRequestGreetingItem.Text
    | ResellerWelcomeCopyRequestGreetingItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
