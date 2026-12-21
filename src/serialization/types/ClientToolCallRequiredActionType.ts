import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientToolCallRequiredActionType } from '../../api/types/ClientToolCallRequiredActionType';

export const ClientToolCallRequiredActionType: core.serialization.Schema<
  ClientToolCallRequiredActionType.Raw,
  ElevenLabs.ClientToolCallRequiredActionType
> = clientToolCallRequiredActionType;

export declare namespace ClientToolCallRequiredActionType {
  export type Raw = 'client_tool_call';
}
