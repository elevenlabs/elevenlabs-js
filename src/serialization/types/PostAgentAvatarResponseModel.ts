import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  postAgentAvatarResponseModelRequest,
  postAgentAvatarResponseModelResponse,
} from '../../api/types/PostAgentAvatarResponseModel';

export const PostAgentAvatarResponseModel: core.serialization.Schema<
  PostAgentAvatarResponseModel.Raw,
  ElevenLabs.PostAgentAvatarResponseModel
> = postAgentAvatarResponseModelResponse;

export declare namespace PostAgentAvatarResponseModel {
  export interface Raw {
    agent_id: string;
    avatar_url?: string | null;
  }
}
