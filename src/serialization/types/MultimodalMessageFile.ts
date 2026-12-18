import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  multimodalMessageFileRequest,
  multimodalMessageFileResponse,
} from '../../api/types/MultimodalMessageFile';
import type { MultimodalMessageFileType } from './MultimodalMessageFileType';

export const MultimodalMessageFile: core.serialization.Schema<
  MultimodalMessageFile.Raw,
  ElevenLabs.MultimodalMessageFile
> = multimodalMessageFileResponse;

export declare namespace MultimodalMessageFile {
  export interface Raw {
    type?: MultimodalMessageFileType.Raw | null;
    file_id: string;
  }
}
