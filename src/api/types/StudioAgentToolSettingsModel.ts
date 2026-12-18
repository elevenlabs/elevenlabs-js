import * as core from '../../core';

export interface StudioAgentToolSettingsModel {
  skipConfirmation?: boolean;
}
/**
 * zurg schema for the StudioAgentToolSettingsModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const studioAgentToolSettingsModel: core.serialization.Schema<
  any,
  StudioAgentToolSettingsModel
> = core.serialization.object({
  skipConfirmation: core.serialization.property(
    'skip_confirmation',
    core.serialization.boolean().optional(),
  ),
});
export const studioAgentToolSettingsModelResponse = studioAgentToolSettingsModel;
export const studioAgentToolSettingsModelRequest = studioAgentToolSettingsModel;
