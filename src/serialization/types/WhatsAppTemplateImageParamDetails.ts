import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateImageParamDetailsRequest,
  whatsAppTemplateImageParamDetailsResponse,
} from '../../api/types/WhatsAppTemplateImageParamDetails';

export const WhatsAppTemplateImageParamDetails: core.serialization.Schema<
  WhatsAppTemplateImageParamDetails.Raw,
  ElevenLabs.WhatsAppTemplateImageParamDetails
> = whatsAppTemplateImageParamDetailsResponse;

export declare namespace WhatsAppTemplateImageParamDetails {
  export interface Raw {
    link: string;
  }
}
