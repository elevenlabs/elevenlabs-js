import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sessionStartedMessageType } from '../../api/types/SessionStartedMessageType';

export const SessionStartedMessageType: core.serialization.Schema<
  SessionStartedMessageType.Raw,
  ElevenLabs.SessionStartedMessageType
> = sessionStartedMessageType;

export declare namespace SessionStartedMessageType {
  export type Raw = 'session_started';
}
