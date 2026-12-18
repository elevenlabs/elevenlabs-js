import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentFailureResponseExampleType } from '../../api/types/AgentFailureResponseExampleType';

export const AgentFailureResponseExampleType: core.serialization.Schema<
  AgentFailureResponseExampleType.Raw,
  ElevenLabs.AgentFailureResponseExampleType
> = agentFailureResponseExampleType;

export declare namespace AgentFailureResponseExampleType {
  export type Raw = 'failure';
}
