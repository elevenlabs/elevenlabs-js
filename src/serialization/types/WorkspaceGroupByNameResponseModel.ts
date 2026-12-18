import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceGroupByNameResponseModelRequest,
  workspaceGroupByNameResponseModelResponse,
} from '../../api/types/WorkspaceGroupByNameResponseModel';

export const WorkspaceGroupByNameResponseModel: core.serialization.Schema<
  WorkspaceGroupByNameResponseModel.Raw,
  ElevenLabs.WorkspaceGroupByNameResponseModel
> = workspaceGroupByNameResponseModelResponse;

export declare namespace WorkspaceGroupByNameResponseModel {
  export interface Raw {
    name: string;
    id: string;
    members_emails: string[];
  }
}
