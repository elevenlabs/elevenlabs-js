import * as core from '../../core';
import { SessionStartedMessageType, sessionStartedMessageType } from './SessionStartedMessageType';
import { SessionStartedConfig, sessionStartedConfig } from './SessionStartedConfig';

export interface SessionStarted {
  messageType?: SessionStartedMessageType;
  sessionId: string;
  config: SessionStartedConfig;
}
/**
 * zurg schema for the SessionStarted model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sessionStarted: core.serialization.Schema<any, SessionStarted> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => sessionStartedMessageType).optional(),
    ),
    sessionId: core.serialization.property('session_id', core.serialization.string()),
    config: core.serialization.lazy(() => sessionStartedConfig),
  });
export const sessionStartedResponse = sessionStarted;
export const sessionStartedRequest = sessionStarted;
