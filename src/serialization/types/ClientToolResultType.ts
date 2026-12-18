import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientToolResultType } from '../../api/types/ClientToolResultType';

export const ClientToolResultType: core.serialization.Schema<
  ClientToolResultType.Raw,
  ElevenLabs.ClientToolResultType
> = clientToolResultType;

export declare namespace ClientToolResultType {
  export type Raw = 'client_tool_result';
}
