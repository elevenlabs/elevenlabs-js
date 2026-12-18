import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { fileInputConfigRequest, fileInputConfigResponse } from '../../api/types/FileInputConfig';

export const FileInputConfig: core.serialization.Schema<
  FileInputConfig.Raw,
  ElevenLabs.FileInputConfig
> = fileInputConfigResponse;

export declare namespace FileInputConfig {
  export interface Raw {
    enabled?: boolean | null;
    max_files_in_memory?: number | null;
    max_files_per_conversation?: number | null;
  }
}
