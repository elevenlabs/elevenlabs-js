import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { multimodalMessageFilesItemType } from '../../api/types/MultimodalMessageFilesItemType';

export const MultimodalMessageFilesItemType: core.serialization.Schema<
  MultimodalMessageFilesItemType.Raw,
  ElevenLabs.MultimodalMessageFilesItemType
> = multimodalMessageFilesItemType;

export declare namespace MultimodalMessageFilesItemType {
  export type Raw = 'file_input';
}
