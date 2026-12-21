import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userMemorySettingsOutputRequest,
  userMemorySettingsOutputResponse,
} from '../../api/types/UserMemorySettingsOutput';
import type { IdentityPolicyOutput } from './IdentityPolicyOutput';
import type { UserMemoryScale } from './UserMemoryScale';

export const UserMemorySettingsOutput: core.serialization.Schema<
  UserMemorySettingsOutput.Raw,
  ElevenLabs.UserMemorySettingsOutput
> = userMemorySettingsOutputResponse;

export declare namespace UserMemorySettingsOutput {
  export interface Raw {
    enabled?: boolean | null;
    scale?: UserMemoryScale.Raw | null;
    identity_policy?: IdentityPolicyOutput.Raw | null;
  }
}
