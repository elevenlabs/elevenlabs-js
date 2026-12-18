import * as core from '../../core';

export const TemplateRunStatus = {
  Pending: 'pending',
  Generating: 'generating',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type TemplateRunStatus = (typeof TemplateRunStatus)[keyof typeof TemplateRunStatus];

export const templateRunStatus: core.serialization.Schema<any, TemplateRunStatus> =
  core.serialization.enum_(['pending', 'generating', 'completed', 'failed']);
