import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userTranscriptRequest, userTranscriptResponse } from '../../api/types/UserTranscript';
import type { UserTranscriptType } from './UserTranscriptType';
import type { UserTranscriptUserTranscriptItem } from './UserTranscriptUserTranscriptItem';

export const UserTranscript: core.serialization.Schema<
  UserTranscript.Raw,
  ElevenLabs.UserTranscript
> = userTranscriptResponse as unknown as core.serialization.Schema<
  UserTranscript.Raw,
  ElevenLabs.UserTranscript
>;

export declare namespace UserTranscript {
  export interface Raw {
    type: UserTranscriptType.Raw;
    event_id: number;
    user_transcript: UserTranscriptUserTranscriptItem.Raw[];
  }
}
