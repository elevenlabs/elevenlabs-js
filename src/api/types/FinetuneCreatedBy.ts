import * as core from '../../core';

export const FinetuneCreatedBy = {
  Self: 'self',
  Workspace: 'workspace',
  Elevenlabs: 'elevenlabs',
} as const;

export type FinetuneCreatedBy = (typeof FinetuneCreatedBy)[keyof typeof FinetuneCreatedBy];

export const finetuneCreatedBy: core.serialization.Schema<any, FinetuneCreatedBy> =
  core.serialization.enum_(['self', 'workspace', 'elevenlabs']);
