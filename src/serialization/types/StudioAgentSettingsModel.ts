import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  studioAgentSettingsModelRequest,
  studioAgentSettingsModelResponse,
} from '../../api/types/StudioAgentSettingsModel';
import type { StudioAgentToolSettingsModel } from './StudioAgentToolSettingsModel';

export const StudioAgentSettingsModel: core.serialization.Schema<
  StudioAgentSettingsModel.Raw,
  ElevenLabs.StudioAgentSettingsModel
> = studioAgentSettingsModelResponse;

export declare namespace StudioAgentSettingsModel {
  export interface Raw {
    tool_settings?: Record<string, StudioAgentToolSettingsModel.Raw> | null;
  }
}
