import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateImageParamRequest,
  whatsAppTemplateImageParamResponse,
} from '../../api/types/WhatsAppTemplateImageParam';
import type { WhatsAppTemplateImageParamDetails } from './WhatsAppTemplateImageParamDetails';

export const WhatsAppTemplateImageParam: core.serialization.Schema<
  WhatsAppTemplateImageParam.Raw,
  ElevenLabs.WhatsAppTemplateImageParam
> = whatsAppTemplateImageParamResponse;

export declare namespace WhatsAppTemplateImageParam {
  export interface Raw {
    image: WhatsAppTemplateImageParamDetails.Raw;
  }
}
