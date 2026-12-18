import * as core from '../../core';

export const ToolSortBy = {
  Name: 'name',
  CreatedAt: 'created_at',
} as const;

export type ToolSortBy = (typeof ToolSortBy)[keyof typeof ToolSortBy];

export const toolSortBy: core.serialization.Schema<any, ToolSortBy> = core.serialization.enum_([
  'name',
  'created_at',
]);
