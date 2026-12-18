import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  fileInputConfigWorkflowOverrideRequest,
  fileInputConfigWorkflowOverrideResponse,
} from '../../api/types/FileInputConfigWorkflowOverride';

export const FileInputConfigWorkflowOverride: core.serialization.Schema<
  FileInputConfigWorkflowOverride.Raw,
  ElevenLabs.FileInputConfigWorkflowOverride
> = fileInputConfigWorkflowOverrideResponse;

export declare namespace FileInputConfigWorkflowOverride {
  export interface Raw {
    enabled?: boolean | null;
    max_files_in_memory?: number | null;
    max_files_per_conversation?: number | null;
  }
}
