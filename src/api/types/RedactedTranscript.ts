import * as core from '../../core';
import {
  RedactedTranscriptMessageType,
  redactedTranscriptMessageType,
} from './RedactedTranscriptMessageType';

export interface RedactedTranscript {
  messageType?: RedactedTranscriptMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  text: string;
  redactedText: string;
}
/**
 * zurg schema for the RedactedTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const redactedTranscript: core.serialization.Schema<any, RedactedTranscript> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => redactedTranscriptMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    text: core.serialization.string(),
    redactedText: core.serialization.property('redacted_text', core.serialization.string()),
  });
export const redactedTranscriptResponse = redactedTranscript;
export const redactedTranscriptRequest = redactedTranscript;
