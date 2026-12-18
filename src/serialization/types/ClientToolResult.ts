import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientToolResultRequest,
  clientToolResultResponse,
} from '../../api/types/ClientToolResult';
import type { ClientToolResultErrorType } from './ClientToolResultErrorType';
import type { ClientToolResultType } from './ClientToolResultType';

export const ClientToolResult: core.serialization.Schema<
  ClientToolResult.Raw,
  ElevenLabs.ClientToolResult
> = clientToolResultResponse;

export declare namespace ClientToolResult {
  export interface Raw {
    type?: ClientToolResultType.Raw | null;
    tool_call_id: string;
    result: string;
    is_error: boolean;
    error_type?: ClientToolResultErrorType.Raw | null;
  }
}
