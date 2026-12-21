import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingSessionStartedRequest,
  dubbingSessionStartedResponse,
} from '../../api/types/DubbingSessionStarted';
import type { DubbingSessionStartedMessageType } from './DubbingSessionStartedMessageType';

export const DubbingSessionStarted: core.serialization.Schema<
  DubbingSessionStarted.Raw,
  ElevenLabs.DubbingSessionStarted
> = dubbingSessionStartedResponse as unknown as core.serialization.Schema<
  DubbingSessionStarted.Raw,
  ElevenLabs.DubbingSessionStarted
>;

export declare namespace DubbingSessionStarted {
  export interface Raw {
    message_type: DubbingSessionStartedMessageType.Raw;
    session_id: string;
    client_session_id?: string | null;
  }
}
