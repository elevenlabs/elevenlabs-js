import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { fileContentPartRequest, fileContentPartResponse } from '../../api/types/FileContentPart';
import type { FileContentPartSource } from './FileContentPartSource';
import type { FileContentPartType } from './FileContentPartType';

export const FileContentPart: core.serialization.Schema<
  FileContentPart.Raw,
  ElevenLabs.FileContentPart
> = fileContentPartResponse as unknown as core.serialization.Schema<
  FileContentPart.Raw,
  ElevenLabs.FileContentPart
>;

export declare namespace FileContentPart {
  export interface Raw {
    type: FileContentPartType.Raw;
    source: FileContentPartSource.Raw;
  }
}
