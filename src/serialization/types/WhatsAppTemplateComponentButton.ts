import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateComponentButtonRequest,
  whatsAppTemplateComponentButtonResponse,
} from '../../api/types/WhatsAppTemplateComponentButton';

export const WhatsAppTemplateComponentButton: core.serialization.Schema<
  WhatsAppTemplateComponentButton.Raw,
  ElevenLabs.WhatsAppTemplateComponentButton
> = whatsAppTemplateComponentButtonResponse;

export declare namespace WhatsAppTemplateComponentButton {
  export interface Raw {
    type: string;
    text?: string | null;
    url?: string | null;
  }
}
