import * as core from '../../core';
import {
  AgentSpeakerAgentSpeakerEvent,
  agentSpeakerAgentSpeakerEvent,
} from './AgentSpeakerAgentSpeakerEvent';
import { AgentSpeakerType, agentSpeakerType } from './AgentSpeakerType';

export interface AgentSpeaker {
  agentSpeakerEvent: AgentSpeakerAgentSpeakerEvent;
  type?: AgentSpeakerType;
}
/**
 * zurg schema for the AgentSpeaker model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentSpeaker: core.serialization.Schema<any, AgentSpeaker> = core.serialization.object(
  {
    agentSpeakerEvent: core.serialization.property(
      'agent_speaker_event',
      core.serialization.lazy(() => agentSpeakerAgentSpeakerEvent),
    ),
    type: core.serialization.lazy(() => agentSpeakerType).optional(),
  },
);
export const agentSpeakerResponse = agentSpeaker;
export const agentSpeakerRequest = agentSpeaker;
