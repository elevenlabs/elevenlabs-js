import * as core from '../../core';

export const ResourceMetadataResponseModelAnonymousAccessLevelOverride = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type ResourceMetadataResponseModelAnonymousAccessLevelOverride =
  (typeof ResourceMetadataResponseModelAnonymousAccessLevelOverride)[keyof typeof ResourceMetadataResponseModelAnonymousAccessLevelOverride];

export const resourceMetadataResponseModelAnonymousAccessLevelOverride: core.serialization.Schema<
  any,
  ResourceMetadataResponseModelAnonymousAccessLevelOverride
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
