import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateButtonComponentParamsRequest,
  whatsAppTemplateButtonComponentParamsResponse,
} from '../../api/types/WhatsAppTemplateButtonComponentParams';
import type { WhatsAppTemplateTextParam } from './WhatsAppTemplateTextParam';

export const WhatsAppTemplateButtonComponentParams: core.serialization.Schema<
  WhatsAppTemplateButtonComponentParams.Raw,
  ElevenLabs.WhatsAppTemplateButtonComponentParams
> = whatsAppTemplateButtonComponentParamsResponse;

export declare namespace WhatsAppTemplateButtonComponentParams {
  export interface Raw {
    parameters: WhatsAppTemplateTextParam.Raw[];
    index: number;
    sub_type: string;
  }
}
