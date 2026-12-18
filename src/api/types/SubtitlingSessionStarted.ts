import * as core from '../../core';
import {
  SubtitlingSessionStartedMessageType,
  subtitlingSessionStartedMessageType,
} from './SubtitlingSessionStartedMessageType';

export interface SubtitlingSessionStarted {
  messageType: 'session_started';
  sessionId: string;
  clientSessionId?: string;
}
/**
 * zurg schema for the SubtitlingSessionStarted model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingSessionStarted: core.serialization.Schema<any, SubtitlingSessionStarted> =
  core.serialization.object({
    sessionId: core.serialization.property('session_id', core.serialization.string()),
    clientSessionId: core.serialization.property(
      'client_session_id',
      core.serialization.string().optional(),
    ),
  }) as unknown as core.serialization.Schema<any, SubtitlingSessionStarted>;
export const subtitlingSessionStartedResponse = subtitlingSessionStarted;
export const subtitlingSessionStartedRequest = subtitlingSessionStarted;
