import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resourceAccessInfoAccessSource } from '../../api/types/ResourceAccessInfoAccessSource';

export const ResourceAccessInfoAccessSource: core.serialization.Schema<
  ResourceAccessInfoAccessSource.Raw,
  ElevenLabs.ResourceAccessInfoAccessSource
> = resourceAccessInfoAccessSource;

export declare namespace ResourceAccessInfoAccessSource {
  export type Raw = 'creator' | 'explicit' | 'workspace_admin' | 'workspace_default';
}
