import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  identityPolicyInputRequest,
  identityPolicyInputResponse,
} from '../../api/types/IdentityPolicyInput';
import type { IdentityPolicyRule } from './IdentityPolicyRule';

export const IdentityPolicyInput: core.serialization.Schema<
  IdentityPolicyInput.Raw,
  ElevenLabs.IdentityPolicyInput
> = identityPolicyInputResponse;

export declare namespace IdentityPolicyInput {
  export interface Raw {
    rules: IdentityPolicyRule.Raw[];
  }
}
