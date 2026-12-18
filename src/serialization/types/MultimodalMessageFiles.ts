import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { multimodalMessageFilesItem } from '../../api/types/MultimodalMessageFilesItem';
import type { MultimodalMessageFilesItem } from './MultimodalMessageFilesItem';

export const MultimodalMessageFiles: core.serialization.Schema<
  MultimodalMessageFiles.Raw,
  ElevenLabs.MultimodalMessageFiles
> = core.serialization.list(core.serialization.lazy(() => multimodalMessageFilesItem));

export declare namespace MultimodalMessageFiles {
  export type Raw = MultimodalMessageFilesItem.Raw[];
}
