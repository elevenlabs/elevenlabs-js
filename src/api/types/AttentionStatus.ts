import * as core from '../../core';

export const AttentionStatus = {
  Open: 'open',
  Resolved: 'resolved',
  Retrying: 'retrying',
} as const;

export type AttentionStatus = (typeof AttentionStatus)[keyof typeof AttentionStatus];

export const attentionStatus: core.serialization.Schema<any, AttentionStatus> =
  core.serialization.enum_(['open', 'resolved', 'retrying']);
