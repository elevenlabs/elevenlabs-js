import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resourceAccessInfoRole } from '../../api/types/ResourceAccessInfoRole';

export const ResourceAccessInfoRole: core.serialization.Schema<
  ResourceAccessInfoRole.Raw,
  ElevenLabs.ResourceAccessInfoRole
> = resourceAccessInfoRole;

export declare namespace ResourceAccessInfoRole {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
