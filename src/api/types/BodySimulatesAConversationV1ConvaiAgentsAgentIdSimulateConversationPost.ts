import * as core from '../../core';
import {
  ConversationSimulationSpecification,
  conversationSimulationSpecification,
} from './ConversationSimulationSpecification';
import { PromptEvaluationCriteria, promptEvaluationCriteria } from './PromptEvaluationCriteria';

export interface BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost {
  /** A specification that will be used to simulate a conversation between an agent and an AI user. */
  simulationSpecification: ConversationSimulationSpecification;
  /** A list of evaluation criteria to test */
  extraEvaluationCriteria?: PromptEvaluationCriteria[];
  /** Maximum number of new turns to generate in the conversation simulation */
  newTurnsLimit?: number;
}
/**
 * zurg schema for the BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost: core.serialization.Schema<
  any,
  BodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost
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
export const bodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostResponse =
  bodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost;
export const bodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPostRequest =
  bodySimulatesAConversationV1ConvaiAgentsAgentIdSimulateConversationPost;
