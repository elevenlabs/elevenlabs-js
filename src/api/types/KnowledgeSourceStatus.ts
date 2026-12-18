import * as core from '../../core';

export const KnowledgeSourceStatus = {
  Processing: 'processing',
  Ready: 'ready',
  Error: 'error',
} as const;

export type KnowledgeSourceStatus =
  (typeof KnowledgeSourceStatus)[keyof typeof KnowledgeSourceStatus];

export const knowledgeSourceStatus: core.serialization.Schema<any, KnowledgeSourceStatus> =
  core.serialization.enum_(['processing', 'ready', 'error']);
