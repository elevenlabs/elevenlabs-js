import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingSessionStartedMessageType } from '../../api/types/DubbingSessionStartedMessageType';

export const DubbingSessionStartedMessageType: core.serialization.Schema<
  DubbingSessionStartedMessageType.Raw,
  ElevenLabs.DubbingSessionStartedMessageType
> = dubbingSessionStartedMessageType;

export declare namespace DubbingSessionStartedMessageType {
  export type Raw = 'session_started';
}
