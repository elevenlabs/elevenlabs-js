import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resourceAccessInfoRequest,
  resourceAccessInfoResponse,
} from '../../api/types/ResourceAccessInfo';
import type { ResourceAccessInfoAccessSource } from './ResourceAccessInfoAccessSource';
import type { ResourceAccessInfoAnonymousAccessLevelOverride } from './ResourceAccessInfoAnonymousAccessLevelOverride';
import type { ResourceAccessInfoRole } from './ResourceAccessInfoRole';

export const ResourceAccessInfo: core.serialization.Schema<
  ResourceAccessInfo.Raw,
  ElevenLabs.ResourceAccessInfo
> = resourceAccessInfoResponse;

export declare namespace ResourceAccessInfo {
  export interface Raw {
    is_creator: boolean;
    creator_name: string;
    creator_email: string;
    role: ResourceAccessInfoRole.Raw;
    anonymous_access_level_override?: ResourceAccessInfoAnonymousAccessLevelOverride.Raw | null;
    access_source?: ResourceAccessInfoAccessSource.Raw | null;
  }
}
