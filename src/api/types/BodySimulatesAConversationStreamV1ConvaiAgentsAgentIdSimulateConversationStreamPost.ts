import * as core from '../../core';
import {
  ConversationSimulationSpecification,
  conversationSimulationSpecification,
} from './ConversationSimulationSpecification';
import { PromptEvaluationCriteria, promptEvaluationCriteria } from './PromptEvaluationCriteria';

export interface BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost {
  /** A specification that will be used to simulate a conversation between an agent and an AI user. */
  simulationSpecification: ConversationSimulationSpecification;
  /** A list of evaluation criteria to test */
  extraEvaluationCriteria?: PromptEvaluationCriteria[];
  /** Maximum number of new turns to generate in the conversation simulation */
  newTurnsLimit?: number;
}
/**
 * zurg schema for the BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost: core.serialization.Schema<
  any,
  BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost
> = core.serialization.object({
  simulationSpecification: core.serialization.property(
    'simulation_specification',
    core.serialization.lazy(() => conversationSimulationSpecification),
  ),
  extraEvaluationCriteria: core.serialization.property(
    'extra_evaluation_criteria',
    core.serialization.list(core.serialization.lazy(() => promptEvaluationCriteria)).optional(),
  ),
  newTurnsLimit: core.serialization.property(
    'new_turns_limit',
    core.serialization.number().optional(),
  ),
});
export const simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostResponse =
  bodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost;
export const simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostRequest =
  bodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost;
