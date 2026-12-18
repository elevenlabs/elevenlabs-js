import * as core from '../../core';

export interface CaptionStyleTemplateModel {
  key: string;
  label: string;
  requiresHighFps?: boolean;
}
/**
 * zurg schema for the CaptionStyleTemplateModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const captionStyleTemplateModel: core.serialization.Schema<any, CaptionStyleTemplateModel> =
  core.serialization.object({
    key: core.serialization.string(),
    label: core.serialization.string(),
    requiresHighFps: core.serialization.property(
      'requires_high_fps',
      core.serialization.boolean().optional(),
    ),
  });
export const captionStyleTemplateModelResponse = captionStyleTemplateModel;
export const captionStyleTemplateModelRequest = captionStyleTemplateModel;
