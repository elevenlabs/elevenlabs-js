import * as core from '../../core';
import { UserTranscriptType, userTranscriptType } from './UserTranscriptType';
import {
  UserTranscriptUserTranscriptItem,
  userTranscriptUserTranscriptItem,
} from './UserTranscriptUserTranscriptItem';

export interface UserTranscript {
  type: 'user_transcript';
  eventId: number;
  userTranscript: UserTranscriptUserTranscriptItem[];
}
/**
 * zurg schema for the UserTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userTranscript: core.serialization.Schema<any, UserTranscript> =
  core.serialization.object({
    eventId: core.serialization.property('event_id', core.serialization.number()),
    userTranscript: core.serialization.property(
      'user_transcript',
      core.serialization.list(core.serialization.lazy(() => userTranscriptUserTranscriptItem)),
    ),
  }) as unknown as core.serialization.Schema<any, UserTranscript>;
export const userTranscriptResponse = userTranscript;
export const userTranscriptRequest = userTranscript;
