import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientToolResultItemType } from '../../api/types/ClientToolResultItemType';

export const ClientToolResultItemType: core.serialization.Schema<
  ClientToolResultItemType.Raw,
  ElevenLabs.ClientToolResultItemType
> = clientToolResultItemType;

export declare namespace ClientToolResultItemType {
  export type Raw = 'client_tool_result';
}
