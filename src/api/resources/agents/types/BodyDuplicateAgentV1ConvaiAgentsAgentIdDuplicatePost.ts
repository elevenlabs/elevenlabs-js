import * as core from '../../../../core';

export interface BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost {
  /** A name to make the agent easier to find */
  name?: string;
}
/**
 * zurg schema for the BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost: core.serialization.Schema<
  any,
  BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost
> = core.serialization.object({
  name: core.serialization.string().optional(),
});
export const bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostResponse =
  bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost;
export const bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePostRequest =
  bodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost;
