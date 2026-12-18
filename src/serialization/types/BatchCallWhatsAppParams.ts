import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  batchCallWhatsAppParamsRequest,
  batchCallWhatsAppParamsResponse,
} from '../../api/types/BatchCallWhatsAppParams';

export const BatchCallWhatsAppParams: core.serialization.Schema<
  BatchCallWhatsAppParams.Raw,
  ElevenLabs.BatchCallWhatsAppParams
> = batchCallWhatsAppParamsResponse;

export declare namespace BatchCallWhatsAppParams {
  export interface Raw {
    whatsapp_phone_number_id?: string | null;
    whatsapp_call_permission_request_template_name: string;
    whatsapp_call_permission_request_template_language_code: string;
  }
}
