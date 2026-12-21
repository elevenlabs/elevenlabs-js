import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeCopySubjectItemRequest,
  resellerWelcomeCopySubjectItemResponse,
} from '../../api/types/ResellerWelcomeCopySubjectItem';
import type { PlaceholderBlock as _PlaceholderBlock } from './PlaceholderBlock';
import type { TextBlock as _TextBlock } from './TextBlock';

export const ResellerWelcomeCopySubjectItem: core.serialization.Schema<
  ResellerWelcomeCopySubjectItem.Raw,
  ElevenLabs.ResellerWelcomeCopySubjectItem
> = resellerWelcomeCopySubjectItemResponse;

export declare namespace ResellerWelcomeCopySubjectItem {
  export type Raw =
    | ResellerWelcomeCopySubjectItem.Text
    | ResellerWelcomeCopySubjectItem.Placeholder;

  export interface Text extends _TextBlock.Raw {
    type: 'text';
  }
  export interface Placeholder extends _PlaceholderBlock.Raw {
    type: 'placeholder';
  }
}
