import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  awaitingApprovalRequest,
  awaitingApprovalResponse,
} from '../../api/types/AwaitingApproval';
import type { AwaitingApprovalState } from './AwaitingApprovalState';

export const AwaitingApproval: core.serialization.Schema<
  AwaitingApproval.Raw,
  ElevenLabs.AwaitingApproval
> = awaitingApprovalResponse;

export declare namespace AwaitingApproval {
  export interface Raw {
    service_id: string;
    tool_call_id: string;
    tool_name: string;
    tool_description?: string | null;
    parameters: Record<string, unknown>;
    timestamp?: string | null;
    state: AwaitingApprovalState.Raw;
    approval_timeout_secs?: number | null;
  }
}
