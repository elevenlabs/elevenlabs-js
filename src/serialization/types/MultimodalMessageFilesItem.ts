import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  multimodalMessageFilesItemRequest,
  multimodalMessageFilesItemResponse,
} from '../../api/types/MultimodalMessageFilesItem';
import type { MultimodalMessageFilesItemType } from './MultimodalMessageFilesItemType';

export const MultimodalMessageFilesItem: core.serialization.Schema<
  MultimodalMessageFilesItem.Raw,
  ElevenLabs.MultimodalMessageFilesItem
> = multimodalMessageFilesItemResponse;

export declare namespace MultimodalMessageFilesItem {
  export interface Raw {
    type?: MultimodalMessageFilesItemType.Raw | null;
    file_id: string;
  }
}
