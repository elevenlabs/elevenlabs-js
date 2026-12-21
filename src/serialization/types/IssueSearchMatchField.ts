import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { issueSearchMatchField } from '../../api/types/IssueSearchMatchField';

export const IssueSearchMatchField: core.serialization.Schema<
  IssueSearchMatchField.Raw,
  ElevenLabs.IssueSearchMatchField
> = issueSearchMatchField;

export declare namespace IssueSearchMatchField {
  export type Raw = 'title' | 'description' | 'comment' | 'turn_comment';
}
