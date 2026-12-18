import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientToolCallRequiredActionRequest,
  clientToolCallRequiredActionResponse,
} from '../../api/types/ClientToolCallRequiredAction';
import type { ClientToolCallRequiredActionType } from './ClientToolCallRequiredActionType';

export const ClientToolCallRequiredAction: core.serialization.Schema<
  ClientToolCallRequiredAction.Raw,
  ElevenLabs.ClientToolCallRequiredAction
> = clientToolCallRequiredActionResponse;

export declare namespace ClientToolCallRequiredAction {
  export interface Raw {
    type?: ClientToolCallRequiredActionType.Raw | null;
    tool_call_id: string;
    tool_name: string;
    parameters: Record<string, unknown>;
  }
}
