import * as core from '../../core';

export const ResourceAccessInfoRole = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type ResourceAccessInfoRole =
  (typeof ResourceAccessInfoRole)[keyof typeof ResourceAccessInfoRole];

export const resourceAccessInfoRole: core.serialization.Schema<any, ResourceAccessInfoRole> =
  core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
