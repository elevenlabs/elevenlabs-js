import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { closeSocketRequest, closeSocketResponse } from '../../api/types/CloseSocket';

export const CloseSocket: core.serialization.Schema<CloseSocket.Raw, ElevenLabs.CloseSocket> =
  closeSocketResponse;

export declare namespace CloseSocket {
  export interface Raw {
    close_socket?: boolean | null;
  }
}
