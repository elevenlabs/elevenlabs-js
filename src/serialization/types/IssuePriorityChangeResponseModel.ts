import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  issuePriorityChangeResponseModelRequest,
  issuePriorityChangeResponseModelResponse,
} from '../../api/types/IssuePriorityChangeResponseModel';
import type { AgentIssuePriority } from './AgentIssuePriority';

export const IssuePriorityChangeResponseModel: core.serialization.Schema<
  IssuePriorityChangeResponseModel.Raw,
  ElevenLabs.IssuePriorityChangeResponseModel
> = issuePriorityChangeResponseModelResponse;

export declare namespace IssuePriorityChangeResponseModel {
  export interface Raw {
    priority: AgentIssuePriority.Raw | null;
    changed_by_user_id: string;
    changed_at_unix_secs: number;
  }
}
