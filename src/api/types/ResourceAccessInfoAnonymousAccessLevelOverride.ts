import * as core from '../../core';

export const ResourceAccessInfoAnonymousAccessLevelOverride = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type ResourceAccessInfoAnonymousAccessLevelOverride =
  (typeof ResourceAccessInfoAnonymousAccessLevelOverride)[keyof typeof ResourceAccessInfoAnonymousAccessLevelOverride];

export const resourceAccessInfoAnonymousAccessLevelOverride: core.serialization.Schema<
  any,
  ResourceAccessInfoAnonymousAccessLevelOverride
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
