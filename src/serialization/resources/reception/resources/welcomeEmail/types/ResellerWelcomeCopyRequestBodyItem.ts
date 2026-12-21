import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerWelcomeCopyRequestBodyItemRequest,
  resellerWelcomeCopyRequestBodyItemResponse,
} from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestBodyItem';
import type { PlaceholderBlock as _PlaceholderBlock } from '../../../../../types/PlaceholderBlock';
import type { TextBlock as _TextBlock } from '../../../../../types/TextBlock';

export const ResellerWelcomeCopyRequestBodyItem: core.serialization.Schema<
  ResellerWelcomeCopyRequestBodyItem.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequestBodyItem
> = resellerWelcomeCopyRequestBodyItemResponse;

export declare namespace ResellerWelcomeCopyRequestBodyItem {
  export type Raw =
    | ResellerWelcomeCopyRequestBodyItem.Text
    | ResellerWelcomeCopyRequestBodyItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
