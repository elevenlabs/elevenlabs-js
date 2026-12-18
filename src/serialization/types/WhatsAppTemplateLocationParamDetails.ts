import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateLocationParamDetailsRequest,
  whatsAppTemplateLocationParamDetailsResponse,
} from '../../api/types/WhatsAppTemplateLocationParamDetails';

export const WhatsAppTemplateLocationParamDetails: core.serialization.Schema<
  WhatsAppTemplateLocationParamDetails.Raw,
  ElevenLabs.WhatsAppTemplateLocationParamDetails
> = whatsAppTemplateLocationParamDetailsResponse;

export declare namespace WhatsAppTemplateLocationParamDetails {
  export interface Raw {
    latitude: string;
    longitude: string;
    name: string;
    address: string;
  }
}
