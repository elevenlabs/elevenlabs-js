import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateTextParamRequest,
  whatsAppTemplateTextParamResponse,
} from '../../api/types/WhatsAppTemplateTextParam';
import type { WhatsAppTemplateTextParamType } from './WhatsAppTemplateTextParamType';

export const WhatsAppTemplateTextParam: core.serialization.Schema<
  WhatsAppTemplateTextParam.Raw,
  ElevenLabs.WhatsAppTemplateTextParam
> = whatsAppTemplateTextParamResponse as unknown as core.serialization.Schema<
  WhatsAppTemplateTextParam.Raw,
  ElevenLabs.WhatsAppTemplateTextParam
>;

export declare namespace WhatsAppTemplateTextParam {
  export interface Raw {
    parameter_name?: string | null;
    type?: WhatsAppTemplateTextParamType.Raw | null;
    text: string;
  }
}
