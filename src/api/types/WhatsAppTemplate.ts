import * as core from '../../core';
import {
  WhatsAppTemplateParameterFormat,
  whatsAppTemplateParameterFormat,
} from './WhatsAppTemplateParameterFormat';
import { WhatsAppTemplateComponent, whatsAppTemplateComponent } from './WhatsAppTemplateComponent';

export interface WhatsAppTemplate {
  name: string;
  /** https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/supported-languages */
  language: string;
  parameterFormat?: WhatsAppTemplateParameterFormat;
  components: WhatsAppTemplateComponent[];
  /** https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/ */
  category?: string;
}
/**
 * zurg schema for the WhatsAppTemplate model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplate: core.serialization.Schema<any, WhatsAppTemplate> =
  core.serialization.object({
    name: core.serialization.string(),
    language: core.serialization.string(),
    parameterFormat: core.serialization.property(
      'parameter_format',
      core.serialization.lazy(() => whatsAppTemplateParameterFormat).optional(),
    ),
    components: core.serialization.list(core.serialization.lazy(() => whatsAppTemplateComponent)),
    category: core.serialization.string().optional(),
  });
export const whatsAppTemplateResponse = whatsAppTemplate;
export const whatsAppTemplateRequest = whatsAppTemplate;
