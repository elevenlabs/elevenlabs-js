import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateHeaderComponentParamsParametersItemRequest,
  whatsAppTemplateHeaderComponentParamsParametersItemResponse,
} from '../../api/types/WhatsAppTemplateHeaderComponentParamsParametersItem';
import type { WhatsAppTemplateDocumentParam as _WhatsAppTemplateDocumentParam } from './WhatsAppTemplateDocumentParam';
import type { WhatsAppTemplateImageParam as _WhatsAppTemplateImageParam } from './WhatsAppTemplateImageParam';
import type { WhatsAppTemplateLocationParam as _WhatsAppTemplateLocationParam } from './WhatsAppTemplateLocationParam';
import type { WhatsAppTemplateTextParam as _WhatsAppTemplateTextParam } from './WhatsAppTemplateTextParam';

export const WhatsAppTemplateHeaderComponentParamsParametersItem: core.serialization.Schema<
  WhatsAppTemplateHeaderComponentParamsParametersItem.Raw,
  ElevenLabs.WhatsAppTemplateHeaderComponentParamsParametersItem
> = whatsAppTemplateHeaderComponentParamsParametersItemResponse;

export declare namespace WhatsAppTemplateHeaderComponentParamsParametersItem {
  export type Raw =
    | WhatsAppTemplateHeaderComponentParamsParametersItem.Text
    | WhatsAppTemplateHeaderComponentParamsParametersItem.Image
    | WhatsAppTemplateHeaderComponentParamsParametersItem.Document
    | WhatsAppTemplateHeaderComponentParamsParametersItem.Location;

  export interface Text extends _WhatsAppTemplateTextParam.Raw {
    type: 'text';
  }
  export type Image = Omit<_WhatsAppTemplateImageParam.Raw, 'type'> & {
    type: 'image';
  };
  export type Document = Omit<_WhatsAppTemplateDocumentParam.Raw, 'type'> & {
    type: 'document';
  };
  export type Location = Omit<_WhatsAppTemplateLocationParam.Raw, 'type'> & {
    type: 'location';
  };
}
