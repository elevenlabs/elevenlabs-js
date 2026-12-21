import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { streamEnvelopeRequest, streamEnvelopeResponse } from '../../api/types/StreamEnvelope';
import type { StreamEnvelopeEvent } from './StreamEnvelopeEvent';

export const StreamEnvelope: core.serialization.Schema<
  StreamEnvelope.Raw,
  ElevenLabs.StreamEnvelope
> = streamEnvelopeResponse;

export declare namespace StreamEnvelope {
  export interface Raw {
    conversation_id: string;
    turn_id: string;
    created_at_unix_ms: number;
    event: StreamEnvelopeEvent.Raw;
  }
}
