import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentSuccessfulResponseExampleRequest,
  agentSuccessfulResponseExampleResponse,
} from '../../api/types/AgentSuccessfulResponseExample';
import type { AgentSuccessfulResponseExampleType } from './AgentSuccessfulResponseExampleType';

export const AgentSuccessfulResponseExample: core.serialization.Schema<
  AgentSuccessfulResponseExample.Raw,
  ElevenLabs.AgentSuccessfulResponseExample
> = agentSuccessfulResponseExampleResponse;

export declare namespace AgentSuccessfulResponseExample {
  export interface Raw {
    response: string;
    type: AgentSuccessfulResponseExampleType.Raw;
  }
}
