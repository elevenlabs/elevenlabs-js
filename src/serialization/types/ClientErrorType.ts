import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientErrorType } from '../../api/types/ClientErrorType';

export const ClientErrorType: core.serialization.Schema<
  ClientErrorType.Raw,
  ElevenLabs.ClientErrorType
> = clientErrorType;

export declare namespace ClientErrorType {
  export type Raw = 'client_error';
}
