import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceGroupResponseModelGroupPvcLimitRequest,
  workspaceGroupResponseModelGroupPvcLimitResponse,
} from '../../api/types/WorkspaceGroupResponseModelGroupPvcLimit';
import type { GroupPvcLimit2 } from './GroupPvcLimit2';

export const WorkspaceGroupResponseModelGroupPvcLimit: core.serialization.Schema<
  WorkspaceGroupResponseModelGroupPvcLimit.Raw,
  ElevenLabs.WorkspaceGroupResponseModelGroupPvcLimit
> = workspaceGroupResponseModelGroupPvcLimitResponse;

export declare namespace WorkspaceGroupResponseModelGroupPvcLimit {
  export type Raw = number | GroupPvcLimit2.Raw;
}
