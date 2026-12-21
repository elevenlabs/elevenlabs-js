import * as core from '../../core';
import { StreamEnvelopeEvent, streamEnvelopeEvent } from './StreamEnvelopeEvent';

export interface StreamEnvelope {
  conversationId: string;
  turnId: string;
  createdAtUnixMs: number;
  event: StreamEnvelopeEvent;
}
/**
 * zurg schema for the StreamEnvelope model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const streamEnvelope: core.serialization.Schema<any, StreamEnvelope> =
  core.serialization.object({
    conversationId: core.serialization.property('conversation_id', core.serialization.string()),
    turnId: core.serialization.property('turn_id', core.serialization.string()),
    createdAtUnixMs: core.serialization.property('created_at_unix_ms', core.serialization.number()),
    event: core.serialization.lazy(() => streamEnvelopeEvent),
  });
export const streamEnvelopeResponse = streamEnvelope;
export const streamEnvelopeRequest = streamEnvelope;
