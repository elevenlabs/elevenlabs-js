import * as core from '../../core';

export const RenderStatus = {
  Complete: 'complete',
  Processing: 'processing',
  Failed: 'failed',
} as const;

export type RenderStatus = (typeof RenderStatus)[keyof typeof RenderStatus];

export const renderStatus: core.serialization.Schema<any, RenderStatus> = core.serialization.enum_([
  'complete',
  'processing',
  'failed',
]);
