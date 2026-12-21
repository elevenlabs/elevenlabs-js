import * as core from '../../core';

export const DocumentUsageModeEnum = {
  Prompt: 'prompt',
  Auto: 'auto',
} as const;

export type DocumentUsageModeEnum =
  (typeof DocumentUsageModeEnum)[keyof typeof DocumentUsageModeEnum];

export const documentUsageModeEnum: core.serialization.Schema<any, DocumentUsageModeEnum> =
  core.serialization.enum_(['prompt', 'auto']);
