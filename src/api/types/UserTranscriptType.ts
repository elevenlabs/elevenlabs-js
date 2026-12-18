import * as core from '../../core';

export const UserTranscriptType = {
  UserTranscript: 'user_transcript',
} as const;

export type UserTranscriptType = (typeof UserTranscriptType)[keyof typeof UserTranscriptType];

export const userTranscriptType: core.serialization.Schema<any, UserTranscriptType> =
  core.serialization.stringLiteral('user_transcript');
