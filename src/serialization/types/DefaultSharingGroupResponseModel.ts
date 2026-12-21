import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  defaultSharingGroupResponseModelRequest,
  defaultSharingGroupResponseModelResponse,
} from '../../api/types/DefaultSharingGroupResponseModel';
import type { DefaultSharingGroupResponseModelPermissionLevel } from './DefaultSharingGroupResponseModelPermissionLevel';
import type { WorkspaceGroupResponseModel } from './WorkspaceGroupResponseModel';

export const DefaultSharingGroupResponseModel: core.serialization.Schema<
  DefaultSharingGroupResponseModel.Raw,
  ElevenLabs.DefaultSharingGroupResponseModel
> = defaultSharingGroupResponseModelResponse;

export declare namespace DefaultSharingGroupResponseModel {
  export interface Raw {
    group: WorkspaceGroupResponseModel.Raw;
    permission_level: DefaultSharingGroupResponseModelPermissionLevel.Raw;
  }
}
