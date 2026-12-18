import * as core from '../../core';

export const MarkActivityReadParamsSmbToolType = {
  MarkActivityRead: 'mark_activity_read',
} as const;

export type MarkActivityReadParamsSmbToolType =
  (typeof MarkActivityReadParamsSmbToolType)[keyof typeof MarkActivityReadParamsSmbToolType];

export const markActivityReadParamsSmbToolType: core.serialization.Schema<
  any,
  MarkActivityReadParamsSmbToolType
> = core.serialization.stringLiteral('mark_activity_read');
