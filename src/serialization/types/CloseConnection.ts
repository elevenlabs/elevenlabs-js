import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { closeConnectionRequest, closeConnectionResponse } from '../../api/types/CloseConnection';
import type { CloseConnectionText } from './CloseConnectionText';

export const CloseConnection: core.serialization.Schema<
  CloseConnection.Raw,
  ElevenLabs.CloseConnection
> = closeConnectionResponse;

export declare namespace CloseConnection {
  export interface Raw {
    text: CloseConnectionText.Raw;
  }
}
