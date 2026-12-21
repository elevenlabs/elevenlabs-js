import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userMemorySettingsInputRequest,
  userMemorySettingsInputResponse,
} from '../../api/types/UserMemorySettingsInput';
import type { IdentityPolicyInput } from './IdentityPolicyInput';
import type { UserMemoryScale } from './UserMemoryScale';

export const UserMemorySettingsInput: core.serialization.Schema<
  UserMemorySettingsInput.Raw,
  ElevenLabs.UserMemorySettingsInput
> = userMemorySettingsInputResponse;

export declare namespace UserMemorySettingsInput {
  export interface Raw {
    enabled?: boolean | null;
    scale?: UserMemoryScale.Raw | null;
    identity_policy?: IdentityPolicyInput.Raw | null;
  }
}
