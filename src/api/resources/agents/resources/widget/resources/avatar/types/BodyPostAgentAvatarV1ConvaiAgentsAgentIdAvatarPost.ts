import * as core from '../../../../../../../../core';

export interface BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost {
  /** An image file to be used as the agent's avatar. */
  avatarFile: core.file.Uploadable;
}
/**
 * zurg schema for the BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost: core.serialization.Schema<
  any,
  BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost
> = core.serialization.object({
  avatarFile: core.serialization.property(
    'avatar_file',
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >,
  ),
});
export const bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostResponse =
  bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost;
export const bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPostRequest =
  bodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost;
