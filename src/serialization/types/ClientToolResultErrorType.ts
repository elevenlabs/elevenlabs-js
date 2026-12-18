import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientToolResultErrorType } from '../../api/types/ClientToolResultErrorType';

export const ClientToolResultErrorType: core.serialization.Schema<
  ClientToolResultErrorType.Raw,
  ElevenLabs.ClientToolResultErrorType
> = clientToolResultErrorType;

export declare namespace ClientToolResultErrorType {
  export type Raw =
    | 'user_rejected'
    | 'external_server'
    | 'external_client'
    | 'customer_auth'
    | 'client_timeout'
    | 'unknown';
}
