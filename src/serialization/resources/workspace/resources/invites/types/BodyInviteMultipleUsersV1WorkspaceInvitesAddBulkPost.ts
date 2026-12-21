import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostRequest,
  bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostResponse,
} from '../../../../../../api/resources/workspace/resources/invites/types/BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost';
import type { SeatType } from '../../../../../types/SeatType';

export const BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost: core.serialization.Schema<
  BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost.Raw,
  ElevenLabs.workspace.invites.BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost
> = bodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostResponse;

export declare namespace BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost {
  export interface Raw {
    emails: string[];
    seat_type?: SeatType.Raw | null;
    group_ids?: string[] | null;
    usage_limit?: number | null;
  }
}
