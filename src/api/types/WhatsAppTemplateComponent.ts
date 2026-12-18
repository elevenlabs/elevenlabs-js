import * as core from '../../core';
import {
  WhatsAppTemplateComponentButton,
  whatsAppTemplateComponentButton,
} from './WhatsAppTemplateComponentButton';

export interface WhatsAppTemplateComponent {
  type: string;
  format?: string;
  text?: string;
  buttons?: WhatsAppTemplateComponentButton[];
}
/**
 * zurg schema for the WhatsAppTemplateComponent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppTemplateComponent: core.serialization.Schema<any, WhatsAppTemplateComponent> =
  core.serialization.object({
    type: core.serialization.string(),
    format: core.serialization.string().optional(),
    text: core.serialization.string().optional(),
    buttons: core.serialization
      .list(core.serialization.lazy(() => whatsAppTemplateComponentButton))
      .optional(),
  });
export const whatsAppTemplateComponentResponse = whatsAppTemplateComponent;
export const whatsAppTemplateComponentRequest = whatsAppTemplateComponent;
