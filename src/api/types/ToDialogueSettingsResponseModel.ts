import * as core from '../../core';

export interface ToDialogueSettingsResponseModel {
  /** Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion. */
  stability?: number;
  /** Determines how strongly the model is guided while generating. Higher values make the model adhere more closely to the voice, at the cost of variation. Not supported by every model. */
  similarity?: number;
  /** Controls how closely the output matches your professional voice clone samples (0–1). Lower values sound more versatile, while higher values preserve more of the original voice characteristics. We recommend 0 for most use cases, but if you do run into issues 0.5 could be a good fallback. Applies only to professional voice clones fine-tuned for the selected v4 model. */
  cloneStrength?: number;
}
/**
 * zurg schema for the ToDialogueSettingsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toDialogueSettingsResponseModel: core.serialization.Schema<
  any,
  ToDialogueSettingsResponseModel
> = core.serialization.object({
  stability: core.serialization.number().optional(),
  similarity: core.serialization.number().optional(),
  cloneStrength: core.serialization.property(
    'clone_strength',
    core.serialization.number().optional(),
  ),
});
export const toDialogueSettingsResponseModelResponse = toDialogueSettingsResponseModel;
export const toDialogueSettingsResponseModelRequest = toDialogueSettingsResponseModel;
