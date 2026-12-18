import * as core from '../../core';

export const FinetuneVisibility = {
  Private: 'private',
  Workspace: 'workspace',
  Public: 'public',
} as const;

export type FinetuneVisibility = (typeof FinetuneVisibility)[keyof typeof FinetuneVisibility];

export const finetuneVisibility: core.serialization.Schema<any, FinetuneVisibility> =
  core.serialization.enum_(['private', 'workspace', 'public']);
