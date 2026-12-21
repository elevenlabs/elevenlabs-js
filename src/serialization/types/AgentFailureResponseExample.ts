import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentFailureResponseExampleRequest,
  agentFailureResponseExampleResponse,
} from '../../api/types/AgentFailureResponseExample';
import type { AgentFailureResponseExampleType } from './AgentFailureResponseExampleType';

export const AgentFailureResponseExample: core.serialization.Schema<
  AgentFailureResponseExample.Raw,
  ElevenLabs.AgentFailureResponseExample
> = agentFailureResponseExampleResponse;

export declare namespace AgentFailureResponseExample {
  export interface Raw {
    response: string;
    type: AgentFailureResponseExampleType.Raw;
  }
}
