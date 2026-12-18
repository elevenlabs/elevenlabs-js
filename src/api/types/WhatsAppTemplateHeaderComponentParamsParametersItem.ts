import * as core from '../../core';
import {
  WhatsAppTemplateTextParam as _WhatsAppTemplateTextParam,
  whatsAppTemplateTextParam,
} from './WhatsAppTemplateTextParam';
import {
  WhatsAppTemplateImageParam as _WhatsAppTemplateImageParam,
  whatsAppTemplateImageParam,
} from './WhatsAppTemplateImageParam';
import {
  WhatsAppTemplateDocumentParam as _WhatsAppTemplateDocumentParam,
  whatsAppTemplateDocumentParam,
} from './WhatsAppTemplateDocumentParam';
import {
  WhatsAppTemplateLocationParam as _WhatsAppTemplateLocationParam,
  whatsAppTemplateLocationParam,
} from './WhatsAppTemplateLocationParam';

export type WhatsAppTemplateHeaderComponentParamsParametersItem =
  | WhatsAppTemplateHeaderComponentParamsParametersItem.Text
  | WhatsAppTemplateHeaderComponentParamsParametersItem.Image
  | WhatsAppTemplateHeaderComponentParamsParametersItem.Document
  | WhatsAppTemplateHeaderComponentParamsParametersItem.Location;

export namespace WhatsAppTemplateHeaderComponentParamsParametersItem {
  export interface Text extends _WhatsAppTemplateTextParam {
    type: 'text';
  }
  export interface Image extends _WhatsAppTemplateImageParam {
    type: 'image';
  }
  export interface Document extends _WhatsAppTemplateDocumentParam {
    type: 'document';
  }
  export interface Location extends _WhatsAppTemplateLocationParam {
    type: 'location';
  }
}

export const whatsAppTemplateHeaderComponentParamsParametersItem: core.serialization.Schema<
  any,
  WhatsAppTemplateHeaderComponentParamsParametersItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => whatsAppTemplateTextParam as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  image: core.serialization.lazyObject(
    () => whatsAppTemplateImageParam as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  document: core.serialization.lazyObject(
    () => whatsAppTemplateDocumentParam as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  location: core.serialization.lazyObject(
    () => whatsAppTemplateLocationParam as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const whatsAppTemplateHeaderComponentParamsParametersItemResponse =
  whatsAppTemplateHeaderComponentParamsParametersItem;
export const whatsAppTemplateHeaderComponentParamsParametersItemRequest =
  whatsAppTemplateHeaderComponentParamsParametersItem;
