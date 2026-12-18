import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostRequest,
  bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostResponse,
} from '../../../../api/resources/agents/types/BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost';

export const BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost: core.serialization.Schema<
  BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost.Raw,
  ElevenLabs.agents.BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost
> = bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostResponse;

export declare namespace BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost {
  export interface Raw {
    name?: string | null;
  }
}
