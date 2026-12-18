import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentSpeakerRequest, agentSpeakerResponse } from '../../api/types/AgentSpeaker';
import type { AgentSpeakerAgentSpeakerEvent } from './AgentSpeakerAgentSpeakerEvent';
import type { AgentSpeakerType } from './AgentSpeakerType';

export const AgentSpeaker: core.serialization.Schema<AgentSpeaker.Raw, ElevenLabs.AgentSpeaker> =
  agentSpeakerResponse;

export declare namespace AgentSpeaker {
  export interface Raw {
    agent_speaker_event: AgentSpeakerAgentSpeakerEvent.Raw;
    type?: AgentSpeakerType.Raw | null;
  }
}
