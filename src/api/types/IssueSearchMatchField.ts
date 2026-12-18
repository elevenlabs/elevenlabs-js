import * as core from '../../core';

export const IssueSearchMatchField = {
  Title: 'title',
  Description: 'description',
  Comment: 'comment',
  TurnComment: 'turn_comment',
} as const;

export type IssueSearchMatchField =
  (typeof IssueSearchMatchField)[keyof typeof IssueSearchMatchField];

export const issueSearchMatchField: core.serialization.Schema<any, IssueSearchMatchField> =
  core.serialization.enum_(['title', 'description', 'comment', 'turn_comment']);
