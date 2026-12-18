import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userTranscriptType } from '../../api/types/UserTranscriptType';

export const UserTranscriptType: core.serialization.Schema<
  UserTranscriptType.Raw,
  ElevenLabs.UserTranscriptType
> = userTranscriptType;

export declare namespace UserTranscriptType {
  export type Raw = 'user_transcript';
}
