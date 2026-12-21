import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateHeaderComponentParamsRequest,
  whatsAppTemplateHeaderComponentParamsResponse,
} from '../../api/types/WhatsAppTemplateHeaderComponentParams';
import type { WhatsAppTemplateHeaderComponentParamsParametersItem } from './WhatsAppTemplateHeaderComponentParamsParametersItem';

export const WhatsAppTemplateHeaderComponentParams: core.serialization.Schema<
  WhatsAppTemplateHeaderComponentParams.Raw,
  ElevenLabs.WhatsAppTemplateHeaderComponentParams
> = whatsAppTemplateHeaderComponentParamsResponse;

export declare namespace WhatsAppTemplateHeaderComponentParams {
  export interface Raw {
    parameters: WhatsAppTemplateHeaderComponentParamsParametersItem.Raw[];
  }
}
