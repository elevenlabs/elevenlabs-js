import * as core from '../../core';

export interface ReceptionTeamMemberResponse {
  /** The member's user ID. */
  userId: string;
  /** The member's email address. */
  email: string;
  /** The member's first name, if set. */
  firstName?: string;
  /** Whether the member owns the workspace. */
  isOwner: boolean;
  /** Whether the member is a workspace admin. */
  isAdmin: boolean;
  /** URL of the member's profile picture, if set. */
  pictureUrl?: string;
  /** Whether the member's access to the workspace is suspended. */
  isSuspended?: boolean;
}
/**
 * zurg schema for the ReceptionTeamMemberResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionTeamMemberResponse: core.serialization.Schema<
  any,
  ReceptionTeamMemberResponse
> = core.serialization.object({
  userId: core.serialization.property('user_id', core.serialization.string()),
  email: core.serialization.string(),
  firstName: core.serialization.property('first_name', core.serialization.string().optional()),
  isOwner: core.serialization.property('is_owner', core.serialization.boolean()),
  isAdmin: core.serialization.property('is_admin', core.serialization.boolean()),
  pictureUrl: core.serialization.property('picture_url', core.serialization.string().optional()),
  isSuspended: core.serialization.property('is_suspended', core.serialization.boolean().optional()),
});
export const receptionTeamMemberResponseResponse = receptionTeamMemberResponse;
export const receptionTeamMemberResponseRequest = receptionTeamMemberResponse;
