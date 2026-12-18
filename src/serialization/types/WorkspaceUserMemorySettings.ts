import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceUserMemorySettingsRequest,
  workspaceUserMemorySettingsResponse,
} from '../../api/types/WorkspaceUserMemorySettings';

export const WorkspaceUserMemorySettings: core.serialization.Schema<
  WorkspaceUserMemorySettings.Raw,
  ElevenLabs.WorkspaceUserMemorySettings
> = workspaceUserMemorySettingsResponse;

export declare namespace WorkspaceUserMemorySettings {
  export interface Raw {
    retention_days?: number | null;
  }
}
