import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientToolResultItemRequest,
  clientToolResultItemResponse,
} from '../../api/types/ClientToolResultItem';
import type { ClientToolResultItemErrorType } from './ClientToolResultItemErrorType';
import type { ClientToolResultItemType } from './ClientToolResultItemType';
import type { FileContentPart } from './FileContentPart';

export const ClientToolResultItem: core.serialization.Schema<
  ClientToolResultItem.Raw,
  ElevenLabs.ClientToolResultItem
> = clientToolResultItemResponse as unknown as core.serialization.Schema<
  ClientToolResultItem.Raw,
  ElevenLabs.ClientToolResultItem
>;

export declare namespace ClientToolResultItem {
  export interface Raw {
    type: ClientToolResultItemType.Raw;
    tool_call_id: string;
    result: string;
    is_error: boolean;
    error_type?: ClientToolResultItemErrorType.Raw | null;
    files?: FileContentPart.Raw[] | null;
  }
}
