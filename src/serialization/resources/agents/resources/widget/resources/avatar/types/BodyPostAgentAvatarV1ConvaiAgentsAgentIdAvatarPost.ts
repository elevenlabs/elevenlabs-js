import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostRequest,
  bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostResponse,
} from '../../../../../../../../api/resources/agents/resources/widget/resources/avatar/types/BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost';

export const BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost: core.serialization.Schema<
  BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost.Raw,
  ElevenLabs.agents.widget.avatar.BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost
> = bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostResponse;

export declare namespace BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost {
  export interface Raw {
    avatar_file: core.file.Uploadable;
  }
}
