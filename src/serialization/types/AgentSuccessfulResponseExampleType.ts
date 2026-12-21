import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentSuccessfulResponseExampleType } from '../../api/types/AgentSuccessfulResponseExampleType';

export const AgentSuccessfulResponseExampleType: core.serialization.Schema<
  AgentSuccessfulResponseExampleType.Raw,
  ElevenLabs.AgentSuccessfulResponseExampleType
> = agentSuccessfulResponseExampleType;

export declare namespace AgentSuccessfulResponseExampleType {
  export type Raw = 'success';
}
