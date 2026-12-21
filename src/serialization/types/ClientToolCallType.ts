import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientToolCallType } from '../../api/types/ClientToolCallType';

export const ClientToolCallType: core.serialization.Schema<
  ClientToolCallType.Raw,
  ElevenLabs.ClientToolCallType
> = clientToolCallType;

export declare namespace ClientToolCallType {
  export type Raw = 'client_tool_call';
}
