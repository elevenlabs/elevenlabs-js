import * as core from '../../core';

export const EditedTranscriptResponseKind = {
  Transcript: 'transcript',
} as const;

export type EditedTranscriptResponseKind =
  (typeof EditedTranscriptResponseKind)[keyof typeof EditedTranscriptResponseKind];

export const editedTranscriptResponseKind: core.serialization.Schema<
  any,
  EditedTranscriptResponseKind
> = core.serialization.stringLiteral('transcript');
