import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { customLlmRequest, customLlmResponse } from '../../api/types/CustomLlm';
import type { CustomLlmApiKey } from './CustomLlmApiKey';
import type { CustomLlmAuthConnection } from './CustomLlmAuthConnection';
import type { CustomLlmMtlsAuthConnection } from './CustomLlmMtlsAuthConnection';
import type { CustomLlmRequestHeadersValue } from './CustomLlmRequestHeadersValue';
import type { CustomLlmapiType } from './CustomLlmapiType';

export const CustomLlm: core.serialization.Schema<CustomLlm.Raw, ElevenLabs.CustomLlm> =
  customLlmResponse;

export declare namespace CustomLlm {
  export interface Raw {
    url: string;
    model_id?: string | null;
    api_key?: CustomLlmApiKey.Raw | null;
    auth_connection?: CustomLlmAuthConnection.Raw | null;
    mtls_auth_connection?: CustomLlmMtlsAuthConnection.Raw | null;
    request_headers?: Record<string, CustomLlmRequestHeadersValue.Raw> | null;
    api_version?: string | null;
    api_type?: CustomLlmapiType.Raw | null;
  }
}
