import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workspaceNowRequest, workspaceNowResponse } from '../../api/types/WorkspaceNow';
import type { DateModel } from './DateModel';

export const WorkspaceNow: core.serialization.Schema<WorkspaceNow.Raw, ElevenLabs.WorkspaceNow> =
  workspaceNowResponse;

export declare namespace WorkspaceNow {
  export interface Raw {
    today: DateModel.Raw;
    hour: number;
    minute: number;
    fetched_at_ms: number;
  }
}
