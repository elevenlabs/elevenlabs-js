import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostRequest,
  simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostResponse,
} from '../../api/types/BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost';
import type { ConversationSimulationSpecification } from './ConversationSimulationSpecification';
import type { PromptEvaluationCriteria } from './PromptEvaluationCriteria';

export const BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost: core.serialization.Schema<
  BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost.Raw,
  ElevenLabs.BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost
> = simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostResponse;

export declare namespace BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost {
  export interface Raw {
    simulation_specification: ConversationSimulationSpecification.Raw;
    extra_evaluation_criteria?: PromptEvaluationCriteria.Raw[] | null;
    new_turns_limit?: number | null;
  }
}
