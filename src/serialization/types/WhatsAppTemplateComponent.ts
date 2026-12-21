import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateComponentRequest,
  whatsAppTemplateComponentResponse,
} from '../../api/types/WhatsAppTemplateComponent';
import type { WhatsAppTemplateComponentButton } from './WhatsAppTemplateComponentButton';

export const WhatsAppTemplateComponent: core.serialization.Schema<
  WhatsAppTemplateComponent.Raw,
  ElevenLabs.WhatsAppTemplateComponent
> = whatsAppTemplateComponentResponse;

export declare namespace WhatsAppTemplateComponent {
  export interface Raw {
    type: string;
    format?: string | null;
    text?: string | null;
    buttons?: WhatsAppTemplateComponentButton.Raw[] | null;
  }
}
