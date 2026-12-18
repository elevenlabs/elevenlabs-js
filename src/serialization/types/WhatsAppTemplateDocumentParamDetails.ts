import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateDocumentParamDetailsRequest,
  whatsAppTemplateDocumentParamDetailsResponse,
} from '../../api/types/WhatsAppTemplateDocumentParamDetails';

export const WhatsAppTemplateDocumentParamDetails: core.serialization.Schema<
  WhatsAppTemplateDocumentParamDetails.Raw,
  ElevenLabs.WhatsAppTemplateDocumentParamDetails
> = whatsAppTemplateDocumentParamDetailsResponse;

export declare namespace WhatsAppTemplateDocumentParamDetails {
  export interface Raw {
    link: string;
    filename?: string | null;
  }
}
