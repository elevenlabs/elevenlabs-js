import * as core from '../../core';
import {
  DubbingSessionStartedMessageType,
  dubbingSessionStartedMessageType,
} from './DubbingSessionStartedMessageType';

export interface DubbingSessionStarted {
  messageType: 'session_started';
  sessionId: string;
  clientSessionId?: string;
}
/**
 * zurg schema for the DubbingSessionStarted model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingSessionStarted: core.serialization.Schema<any, DubbingSessionStarted> =
  core.serialization.object({
    sessionId: core.serialization.property('session_id', core.serialization.string()),
    clientSessionId: core.serialization.property(
      'client_session_id',
      core.serialization.string().optional(),
    ),
  }) as unknown as core.serialization.Schema<any, DubbingSessionStarted>;
export const dubbingSessionStartedResponse = dubbingSessionStarted;
export const dubbingSessionStartedRequest = dubbingSessionStarted;
