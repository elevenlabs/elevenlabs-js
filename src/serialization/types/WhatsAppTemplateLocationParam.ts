import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateLocationParamRequest,
  whatsAppTemplateLocationParamResponse,
} from '../../api/types/WhatsAppTemplateLocationParam';
import type { WhatsAppTemplateLocationParamDetails } from './WhatsAppTemplateLocationParamDetails';

export const WhatsAppTemplateLocationParam: core.serialization.Schema<
  WhatsAppTemplateLocationParam.Raw,
  ElevenLabs.WhatsAppTemplateLocationParam
> = whatsAppTemplateLocationParamResponse;

export declare namespace WhatsAppTemplateLocationParam {
  export interface Raw {
    location: WhatsAppTemplateLocationParamDetails.Raw;
  }
}
