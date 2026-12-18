import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerWelcomeCopyRequestSubjectItemRequest,
  resellerWelcomeCopyRequestSubjectItemResponse,
} from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestSubjectItem';
import type { PlaceholderBlock as _PlaceholderBlock } from '../../../../../types/PlaceholderBlock';
import type { TextBlock as _TextBlock } from '../../../../../types/TextBlock';

export const ResellerWelcomeCopyRequestSubjectItem: core.serialization.Schema<
  ResellerWelcomeCopyRequestSubjectItem.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequestSubjectItem
> = resellerWelcomeCopyRequestSubjectItemResponse;

export declare namespace ResellerWelcomeCopyRequestSubjectItem {
  export type Raw =
    | ResellerWelcomeCopyRequestSubjectItem.Text
    | ResellerWelcomeCopyRequestSubjectItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
