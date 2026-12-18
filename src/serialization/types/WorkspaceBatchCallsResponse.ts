import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceBatchCallsResponseRequest,
  workspaceBatchCallsResponseResponse,
} from '../../api/types/WorkspaceBatchCallsResponse';
import type { BatchCallResponse } from './BatchCallResponse';

export const WorkspaceBatchCallsResponse: core.serialization.Schema<
  WorkspaceBatchCallsResponse.Raw,
  ElevenLabs.WorkspaceBatchCallsResponse
> = workspaceBatchCallsResponseResponse;

export declare namespace WorkspaceBatchCallsResponse {
  export interface Raw {
    batch_calls: BatchCallResponse.Raw[];
    next_doc?: string | null;
    has_more?: boolean | null;
  }
}
