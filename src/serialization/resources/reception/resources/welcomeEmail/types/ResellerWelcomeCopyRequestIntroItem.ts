import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerWelcomeCopyRequestIntroItemRequest,
  resellerWelcomeCopyRequestIntroItemResponse,
} from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestIntroItem';
import type { PlaceholderBlock as _PlaceholderBlock } from '../../../../../types/PlaceholderBlock';
import type { TextBlock as _TextBlock } from '../../../../../types/TextBlock';

export const ResellerWelcomeCopyRequestIntroItem: core.serialization.Schema<
  ResellerWelcomeCopyRequestIntroItem.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequestIntroItem
> = resellerWelcomeCopyRequestIntroItemResponse;

export declare namespace ResellerWelcomeCopyRequestIntroItem {
  export type Raw =
    | ResellerWelcomeCopyRequestIntroItem.Text
    | ResellerWelcomeCopyRequestIntroItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
