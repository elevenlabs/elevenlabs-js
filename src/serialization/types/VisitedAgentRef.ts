import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { visitedAgentRefRequest, visitedAgentRefResponse } from '../../api/types/VisitedAgentRef';

export const VisitedAgentRef: core.serialization.Schema<
  VisitedAgentRef.Raw,
  ElevenLabs.VisitedAgentRef
> = visitedAgentRefResponse;

export declare namespace VisitedAgentRef {
  export interface Raw {
    agent_id: string;
    branch_id?: string | null;
  }
}
