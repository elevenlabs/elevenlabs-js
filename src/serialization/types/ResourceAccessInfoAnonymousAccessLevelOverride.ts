import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resourceAccessInfoAnonymousAccessLevelOverride } from '../../api/types/ResourceAccessInfoAnonymousAccessLevelOverride';

export const ResourceAccessInfoAnonymousAccessLevelOverride: core.serialization.Schema<
  ResourceAccessInfoAnonymousAccessLevelOverride.Raw,
  ElevenLabs.ResourceAccessInfoAnonymousAccessLevelOverride
> = resourceAccessInfoAnonymousAccessLevelOverride;

export declare namespace ResourceAccessInfoAnonymousAccessLevelOverride {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
