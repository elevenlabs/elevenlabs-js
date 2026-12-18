import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { fileContentPartType } from '../../api/types/FileContentPartType';

export const FileContentPartType: core.serialization.Schema<
  FileContentPartType.Raw,
  ElevenLabs.FileContentPartType
> = fileContentPartType;

export declare namespace FileContentPartType {
  export type Raw = 'file';
}
