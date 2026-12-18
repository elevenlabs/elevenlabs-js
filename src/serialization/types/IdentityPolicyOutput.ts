import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  identityPolicyOutputRequest,
  identityPolicyOutputResponse,
} from '../../api/types/IdentityPolicyOutput';
import type { IdentityPolicyRule } from './IdentityPolicyRule';

export const IdentityPolicyOutput: core.serialization.Schema<
  IdentityPolicyOutput.Raw,
  ElevenLabs.IdentityPolicyOutput
> = identityPolicyOutputResponse;

export declare namespace IdentityPolicyOutput {
  export interface Raw {
    rules: IdentityPolicyRule.Raw[];
  }
}
