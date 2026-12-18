import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostRequest,
  bodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostResponse,
} from '../../api/types/BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost';
import type { ConversationSimulationSpecification } from './ConversationSimulationSpecification';
import type { PromptEvaluationCriteria } from './PromptEvaluationCriteria';

export const BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost: core.serialization.Schema<
  BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost.Raw,
  ElevenLabs.BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost
> = bodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostResponse;

export declare namespace BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost {
  export interface Raw {
    simulation_specification: ConversationSimulationSpecification.Raw;
    extra_evaluation_criteria?: PromptEvaluationCriteria.Raw[] | null;
    new_turns_limit?: number | null;
  }
}
