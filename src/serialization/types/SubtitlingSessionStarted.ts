import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingSessionStartedRequest,
  subtitlingSessionStartedResponse,
} from '../../api/types/SubtitlingSessionStarted';
import type { SubtitlingSessionStartedMessageType } from './SubtitlingSessionStartedMessageType';

export const SubtitlingSessionStarted: core.serialization.Schema<
  SubtitlingSessionStarted.Raw,
  ElevenLabs.SubtitlingSessionStarted
> = subtitlingSessionStartedResponse as unknown as core.serialization.Schema<
  SubtitlingSessionStarted.Raw,
  ElevenLabs.SubtitlingSessionStarted
>;

export declare namespace SubtitlingSessionStarted {
  export interface Raw {
    message_type: SubtitlingSessionStartedMessageType.Raw;
    session_id: string;
    client_session_id?: string | null;
  }
}
