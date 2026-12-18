import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateDocumentParamRequest,
  whatsAppTemplateDocumentParamResponse,
} from '../../api/types/WhatsAppTemplateDocumentParam';
import type { WhatsAppTemplateDocumentParamDetails } from './WhatsAppTemplateDocumentParamDetails';

export const WhatsAppTemplateDocumentParam: core.serialization.Schema<
  WhatsAppTemplateDocumentParam.Raw,
  ElevenLabs.WhatsAppTemplateDocumentParam
> = whatsAppTemplateDocumentParamResponse;

export declare namespace WhatsAppTemplateDocumentParam {
  export interface Raw {
    document: WhatsAppTemplateDocumentParamDetails.Raw;
  }
}
