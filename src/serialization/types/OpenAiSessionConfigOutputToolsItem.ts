import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigOutputToolsItemRequest,
  openAiSessionConfigOutputToolsItemResponse,
} from '../../api/types/OpenAiSessionConfigOutputToolsItem';
import type { OpenAiFunctionTool as _OpenAiFunctionTool } from './OpenAiFunctionTool';
import type { OpenAimcpTool as _OpenAimcpTool } from './OpenAimcpTool';

export const OpenAiSessionConfigOutputToolsItem: core.serialization.Schema<
  OpenAiSessionConfigOutputToolsItem.Raw,
  ElevenLabs.OpenAiSessionConfigOutputToolsItem
> = openAiSessionConfigOutputToolsItemResponse;

export declare namespace OpenAiSessionConfigOutputToolsItem {
  export type Raw =
    | OpenAiSessionConfigOutputToolsItem.Function
    | OpenAiSessionConfigOutputToolsItem.Mcp;

  export interface Function extends _OpenAiFunctionTool.Raw {
    type: 'function';
  }
  export interface Mcp extends _OpenAimcpTool.Raw {
    type: 'mcp';
  }
}
