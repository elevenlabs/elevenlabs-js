import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceGroupResponseModelGroupDubbingConcurrencyLimitRequest,
  workspaceGroupResponseModelGroupDubbingConcurrencyLimitResponse,
} from '../../api/types/WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit';
import type { GroupDubbingConcurrencyLimit2 } from './GroupDubbingConcurrencyLimit2';

export const WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit: core.serialization.Schema<
  WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit.Raw,
  ElevenLabs.WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit
> = workspaceGroupResponseModelGroupDubbingConcurrencyLimitResponse;

export declare namespace WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit {
  export type Raw = number | GroupDubbingConcurrencyLimit2.Raw;
}
