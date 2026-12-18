import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  studioAgentToolSettingsModelRequest,
  studioAgentToolSettingsModelResponse,
} from '../../api/types/StudioAgentToolSettingsModel';

export const StudioAgentToolSettingsModel: core.serialization.Schema<
  StudioAgentToolSettingsModel.Raw,
  ElevenLabs.StudioAgentToolSettingsModel
> = studioAgentToolSettingsModelResponse;

export declare namespace StudioAgentToolSettingsModel {
  export interface Raw {
    skip_confirmation?: boolean | null;
  }
}
