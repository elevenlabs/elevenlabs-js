import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentTrustContext } from '../../api/types/AgentTrustContext';

export const AgentTrustContext: core.serialization.Schema<
  AgentTrustContext.Raw,
  ElevenLabs.AgentTrustContext
> = agentTrustContext;

export declare namespace AgentTrustContext {
  export type Raw = 'unknown' | 'low' | 'high';
}
