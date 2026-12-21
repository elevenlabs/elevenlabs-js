import * as core from '../../core';
import {
  StudioAgentToolSettingsModel,
  studioAgentToolSettingsModel,
} from './StudioAgentToolSettingsModel';

export interface StudioAgentSettingsModel {
  toolSettings?: Record<string, StudioAgentToolSettingsModel>;
}
/**
 * zurg schema for the StudioAgentSettingsModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const studioAgentSettingsModel: core.serialization.Schema<any, StudioAgentSettingsModel> =
  core.serialization.object({
    toolSettings: core.serialization.property(
      'tool_settings',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => studioAgentToolSettingsModel),
        )
        .optional(),
    ),
  });
export const studioAgentSettingsModelResponse = studioAgentSettingsModel;
export const studioAgentSettingsModelRequest = studioAgentSettingsModel;
