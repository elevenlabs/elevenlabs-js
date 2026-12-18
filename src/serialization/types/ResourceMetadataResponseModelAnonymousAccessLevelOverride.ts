import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resourceMetadataResponseModelAnonymousAccessLevelOverride } from '../../api/types/ResourceMetadataResponseModelAnonymousAccessLevelOverride';

export const ResourceMetadataResponseModelAnonymousAccessLevelOverride: core.serialization.Schema<
  ResourceMetadataResponseModelAnonymousAccessLevelOverride.Raw,
  ElevenLabs.ResourceMetadataResponseModelAnonymousAccessLevelOverride
> = resourceMetadataResponseModelAnonymousAccessLevelOverride;

export declare namespace ResourceMetadataResponseModelAnonymousAccessLevelOverride {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
