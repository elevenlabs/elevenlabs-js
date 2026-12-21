import * as core from '../../core';
import { AgentHoldAudioConfig, agentHoldAudioConfig } from './AgentHoldAudioConfig';

export interface PostAgentHoldAudioResponseModel {
  agentId: string;
  /** Custom hold audio played on loop to callers waiting in the agent's queue.

Set by uploading a file through the agent hold-audio endpoint. Values sent in
agent create or update requests are ignored. */
  holdAudio: AgentHoldAudioConfig;
}
/**
 * zurg schema for the PostAgentHoldAudioResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const postAgentHoldAudioResponseModel: core.serialization.Schema<
  any,
  PostAgentHoldAudioResponseModel
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  holdAudio: core.serialization.property(
    'hold_audio',
    core.serialization.lazy(() => agentHoldAudioConfig),
  ),
});
export const postAgentHoldAudioResponseModelResponse = postAgentHoldAudioResponseModel;
export const postAgentHoldAudioResponseModelRequest = postAgentHoldAudioResponseModel;
