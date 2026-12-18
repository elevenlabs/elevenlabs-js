import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  followupContextPolicyRequest,
  followupContextPolicyResponse,
} from '../../api/types/FollowupContextPolicy';

export const FollowupContextPolicy: core.serialization.Schema<
  FollowupContextPolicy.Raw,
  ElevenLabs.FollowupContextPolicy
> = followupContextPolicyResponse;

export declare namespace FollowupContextPolicy {
  export interface Raw {
    call_type?: boolean | null;
    previous_conversation_id?: boolean | null;
    previous_summary?: boolean | null;
    previous_transcript?: boolean | null;
  }
}
