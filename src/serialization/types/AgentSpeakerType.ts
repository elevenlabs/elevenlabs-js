import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentSpeakerType } from '../../api/types/AgentSpeakerType';

export const AgentSpeakerType: core.serialization.Schema<
  AgentSpeakerType.Raw,
  ElevenLabs.AgentSpeakerType
> = agentSpeakerType;

export declare namespace AgentSpeakerType {
  export type Raw = 'agent_speaker';
}
