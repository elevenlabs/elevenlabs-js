import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyDeleteExistingInvitationV1WorkspaceInvitesDeleteRequest,
  bodyDeleteExistingInvitationV1WorkspaceInvitesDeleteResponse,
} from '../../../../../../api/resources/workspace/resources/invites/types/BodyDeleteExistingInvitationV1WorkspaceInvitesDelete';

export const BodyDeleteExistingInvitationV1WorkspaceInvitesDelete: core.serialization.Schema<
  BodyDeleteExistingInvitationV1WorkspaceInvitesDelete.Raw,
  ElevenLabs.workspace.invites.BodyDeleteExistingInvitationV1WorkspaceInvitesDelete
> = bodyDeleteExistingInvitationV1WorkspaceInvitesDeleteResponse;

export declare namespace BodyDeleteExistingInvitationV1WorkspaceInvitesDelete {
  export interface Raw {
    email: string;
  }
}
