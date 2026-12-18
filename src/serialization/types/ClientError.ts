import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientErrorRequest, clientErrorResponse } from '../../api/types/ClientError';
import type { ClientErrorErrorEvent } from './ClientErrorErrorEvent';
import type { ClientErrorType } from './ClientErrorType';

export const ClientError: core.serialization.Schema<ClientError.Raw, ElevenLabs.ClientError> =
  clientErrorResponse;

export declare namespace ClientError {
  export interface Raw {
    error_event: ClientErrorErrorEvent.Raw;
    type?: ClientErrorType.Raw | null;
  }
}
