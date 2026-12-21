import * as core from '../../core';
import {
  TranslateSessionStartedMessageType,
  translateSessionStartedMessageType,
} from './TranslateSessionStartedMessageType';

export interface TranslateSessionStarted {
  messageType: 'session_started';
  sessionId: string;
  clientSessionId?: string;
}
/**
 * zurg schema for the TranslateSessionStarted model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateSessionStarted: core.serialization.Schema<any, TranslateSessionStarted> =
  core.serialization.object({
    sessionId: core.serialization.property('session_id', core.serialization.string()),
    clientSessionId: core.serialization.property(
      'client_session_id',
      core.serialization.string().optional(),
    ),
  }) as unknown as core.serialization.Schema<any, TranslateSessionStarted>;
export const translateSessionStartedResponse = translateSessionStarted;
export const translateSessionStartedRequest = translateSessionStarted;
