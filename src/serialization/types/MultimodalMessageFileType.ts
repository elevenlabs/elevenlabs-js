import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { multimodalMessageFileType } from '../../api/types/MultimodalMessageFileType';

export const MultimodalMessageFileType: core.serialization.Schema<
  MultimodalMessageFileType.Raw,
  ElevenLabs.MultimodalMessageFileType
> = multimodalMessageFileType;

export declare namespace MultimodalMessageFileType {
  export type Raw = 'file_input';
}
