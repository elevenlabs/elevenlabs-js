import * as core from '../../core';

export const CommittedTranscriptEntitiesMessageType = {
  CommittedTranscriptEntities: 'committed_transcript_entities',
} as const;

export type CommittedTranscriptEntitiesMessageType =
  (typeof CommittedTranscriptEntitiesMessageType)[keyof typeof CommittedTranscriptEntitiesMessageType];

export const committedTranscriptEntitiesMessageType: core.serialization.Schema<
  any,
  CommittedTranscriptEntitiesMessageType
> = core.serialization.stringLiteral('committed_transcript_entities');
