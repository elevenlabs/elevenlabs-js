import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateBodyComponentParamsRequest,
  whatsAppTemplateBodyComponentParamsResponse,
} from '../../api/types/WhatsAppTemplateBodyComponentParams';
import type { WhatsAppTemplateTextParam } from './WhatsAppTemplateTextParam';

export const WhatsAppTemplateBodyComponentParams: core.serialization.Schema<
  WhatsAppTemplateBodyComponentParams.Raw,
  ElevenLabs.WhatsAppTemplateBodyComponentParams
> = whatsAppTemplateBodyComponentParamsResponse;

export declare namespace WhatsAppTemplateBodyComponentParams {
  export interface Raw {
    parameters: WhatsAppTemplateTextParam.Raw[];
  }
}
