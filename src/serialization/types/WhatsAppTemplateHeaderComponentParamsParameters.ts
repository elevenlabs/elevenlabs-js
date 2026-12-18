import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { whatsAppTemplateHeaderComponentParamsParametersItem } from '../../api/types/WhatsAppTemplateHeaderComponentParamsParametersItem';
import type { WhatsAppTemplateHeaderComponentParamsParametersItem } from './WhatsAppTemplateHeaderComponentParamsParametersItem';

export const WhatsAppTemplateHeaderComponentParamsParameters: core.serialization.Schema<
  WhatsAppTemplateHeaderComponentParamsParameters.Raw,
  ElevenLabs.WhatsAppTemplateHeaderComponentParamsParameters
> = core.serialization.list(
  core.serialization.lazy(() => whatsAppTemplateHeaderComponentParamsParametersItem),
);

export declare namespace WhatsAppTemplateHeaderComponentParamsParameters {
  export type Raw = WhatsAppTemplateHeaderComponentParamsParametersItem.Raw[];
}
