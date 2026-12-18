import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sessionStartedRequest, sessionStartedResponse } from '../../api/types/SessionStarted';
import type { SessionStartedConfig } from './SessionStartedConfig';
import type { SessionStartedMessageType } from './SessionStartedMessageType';

export const SessionStarted: core.serialization.Schema<
  SessionStarted.Raw,
  ElevenLabs.SessionStarted
> = sessionStartedResponse;

export declare namespace SessionStarted {
  export interface Raw {
    message_type?: SessionStartedMessageType.Raw | null;
    session_id: string;
    config: SessionStartedConfig.Raw;
  }
}
