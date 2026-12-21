import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerWelcomeCopyRequestCtaLabelItemRequest,
  resellerWelcomeCopyRequestCtaLabelItemResponse,
} from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestCtaLabelItem';
import type { PlaceholderBlock as _PlaceholderBlock } from '../../../../../types/PlaceholderBlock';
import type { TextBlock as _TextBlock } from '../../../../../types/TextBlock';

export const ResellerWelcomeCopyRequestCtaLabelItem: core.serialization.Schema<
  ResellerWelcomeCopyRequestCtaLabelItem.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequestCtaLabelItem
> = resellerWelcomeCopyRequestCtaLabelItemResponse;

export declare namespace ResellerWelcomeCopyRequestCtaLabelItem {
  export type Raw =
    | ResellerWelcomeCopyRequestCtaLabelItem.Text
    | ResellerWelcomeCopyRequestCtaLabelItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
