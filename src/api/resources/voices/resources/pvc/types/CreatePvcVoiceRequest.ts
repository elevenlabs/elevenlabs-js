import * as core from '../../../../../../core';

export interface CreatePvcVoiceRequest {
  /** The name that identifies this voice. This will be displayed in the dropdown of the website. */
  name: string;
  /** Language used in the samples. */
  language: string;
  /** Description to use for the created voice. */
  description?: string;
  /** Labels for the voice. Keys can be language, accent, gender, or age. */
  labels?: Record<string, string>;
}
/**
 * zurg schema for the CreatePvcVoiceRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createPvcVoiceRequest: core.serialization.Schema<any, CreatePvcVoiceRequest> =
  core.serialization.object({
    name: core.serialization.string(),
    language: core.serialization.string(),
    description: core.serialization.string().optional(),
    labels: core.serialization
      .record(core.serialization.string(), core.serialization.string())
      .optional(),
  });
export const createPvcVoiceRequestResponse = createPvcVoiceRequest;
export const createPvcVoiceRequestRequest = createPvcVoiceRequest;
