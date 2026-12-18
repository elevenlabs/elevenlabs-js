import * as core from '../../core';
import { WhatsAppTemplate, whatsAppTemplate } from './WhatsAppTemplate';

export interface WhatsAppMessageConfig {
  template: WhatsAppTemplate;
}
/**
 * zurg schema for the WhatsAppMessageConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppMessageConfig: core.serialization.Schema<any, WhatsAppMessageConfig> =
  core.serialization.object({
    template: core.serialization.lazy(() => whatsAppTemplate),
  });
export const whatsAppMessageConfigResponse = whatsAppMessageConfig;
export const whatsAppMessageConfigRequest = whatsAppMessageConfig;
