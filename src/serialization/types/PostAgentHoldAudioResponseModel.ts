import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  postAgentHoldAudioResponseModelRequest,
  postAgentHoldAudioResponseModelResponse,
} from '../../api/types/PostAgentHoldAudioResponseModel';
import type { AgentHoldAudioConfig } from './AgentHoldAudioConfig';

export const PostAgentHoldAudioResponseModel: core.serialization.Schema<
  PostAgentHoldAudioResponseModel.Raw,
  ElevenLabs.PostAgentHoldAudioResponseModel
> = postAgentHoldAudioResponseModelResponse;

export declare namespace PostAgentHoldAudioResponseModel {
  export interface Raw {
    agent_id: string;
    hold_audio: AgentHoldAudioConfig.Raw;
  }
}
