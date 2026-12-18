import * as core from '../../core';

/**
 * Names the approved Meta template to send. The server loads the template
itself, so the client never supplies its components.
 */
export interface SubmitWhatsAppTemplateRef {
  name: string;
  /** The template's language code, such as `en_US`. */
  language: string;
}
/**
 * zurg schema for the SubmitWhatsAppTemplateRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const submitWhatsAppTemplateRef: core.serialization.Schema<any, SubmitWhatsAppTemplateRef> =
  core.serialization.object({
    name: core.serialization.string(),
    language: core.serialization.string(),
  });
export const submitWhatsAppTemplateRefResponse = submitWhatsAppTemplateRef;
export const submitWhatsAppTemplateRefRequest = submitWhatsAppTemplateRef;
