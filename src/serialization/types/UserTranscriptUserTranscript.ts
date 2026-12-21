import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userTranscriptUserTranscriptItem } from '../../api/types/UserTranscriptUserTranscriptItem';
import type { UserTranscriptUserTranscriptItem } from './UserTranscriptUserTranscriptItem';

export const UserTranscriptUserTranscript: core.serialization.Schema<
  UserTranscriptUserTranscript.Raw,
  ElevenLabs.UserTranscriptUserTranscript
> = core.serialization.list(core.serialization.lazy(() => userTranscriptUserTranscriptItem));

export declare namespace UserTranscriptUserTranscript {
  export type Raw = UserTranscriptUserTranscriptItem.Raw[];
}
