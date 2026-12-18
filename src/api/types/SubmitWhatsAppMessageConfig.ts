import * as core from '../../core';
import { SubmitWhatsAppTemplateRef, submitWhatsAppTemplateRef } from './SubmitWhatsAppTemplateRef';

export interface SubmitWhatsAppMessageConfig {
  /** Names the approved Meta template to send. The server loads the template
itself, so the client never supplies its components. */
  template: SubmitWhatsAppTemplateRef;
}
/**
 * zurg schema for the SubmitWhatsAppMessageConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const submitWhatsAppMessageConfig: core.serialization.Schema<
  any,
  SubmitWhatsAppMessageConfig
> = core.serialization.object({
  template: core.serialization.lazy(() => submitWhatsAppTemplateRef),
});
export const submitWhatsAppMessageConfigResponse = submitWhatsAppMessageConfig;
export const submitWhatsAppMessageConfigRequest = submitWhatsAppMessageConfig;
