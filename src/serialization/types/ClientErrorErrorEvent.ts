import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientErrorErrorEventRequest,
  clientErrorErrorEventResponse,
} from '../../api/types/ClientErrorErrorEvent';

export const ClientErrorErrorEvent: core.serialization.Schema<
  ClientErrorErrorEvent.Raw,
  ElevenLabs.ClientErrorErrorEvent
> = clientErrorErrorEventResponse;

export declare namespace ClientErrorErrorEvent {
  export interface Raw {
    code: number;
    error_name: string;
    message?: string | null;
  }
}
