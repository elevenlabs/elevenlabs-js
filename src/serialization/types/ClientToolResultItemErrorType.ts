import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientToolResultItemErrorType } from '../../api/types/ClientToolResultItemErrorType';

export const ClientToolResultItemErrorType: core.serialization.Schema<
  ClientToolResultItemErrorType.Raw,
  ElevenLabs.ClientToolResultItemErrorType
> = clientToolResultItemErrorType;

export declare namespace ClientToolResultItemErrorType {
  export type Raw =
    | 'user_rejected'
    | 'external_server'
    | 'external_client'
    | 'customer_auth'
    | 'client_timeout'
    | 'unknown';
}
