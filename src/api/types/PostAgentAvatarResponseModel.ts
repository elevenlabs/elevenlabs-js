import * as core from '../../core';

export interface PostAgentAvatarResponseModel {
  agentId: string;
  avatarUrl?: string;
}
/**
 * zurg schema for the PostAgentAvatarResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const postAgentAvatarResponseModel: core.serialization.Schema<
  any,
  PostAgentAvatarResponseModel
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  avatarUrl: core.serialization.property('avatar_url', core.serialization.string().optional()),
});
export const postAgentAvatarResponseModelResponse = postAgentAvatarResponseModel;
export const postAgentAvatarResponseModelRequest = postAgentAvatarResponseModel;
