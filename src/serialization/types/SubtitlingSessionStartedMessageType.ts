import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingSessionStartedMessageType } from '../../api/types/SubtitlingSessionStartedMessageType';

export const SubtitlingSessionStartedMessageType: core.serialization.Schema<
  SubtitlingSessionStartedMessageType.Raw,
  ElevenLabs.SubtitlingSessionStartedMessageType
> = subtitlingSessionStartedMessageType;

export declare namespace SubtitlingSessionStartedMessageType {
  export type Raw = 'session_started';
}
