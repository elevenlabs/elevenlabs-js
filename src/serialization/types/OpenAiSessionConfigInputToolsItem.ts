import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigInputToolsItemRequest,
  openAiSessionConfigInputToolsItemResponse,
} from '../../api/types/OpenAiSessionConfigInputToolsItem';
import type { OpenAiFunctionTool as _OpenAiFunctionTool } from './OpenAiFunctionTool';
import type { OpenAimcpTool as _OpenAimcpTool } from './OpenAimcpTool';

export const OpenAiSessionConfigInputToolsItem: core.serialization.Schema<
  OpenAiSessionConfigInputToolsItem.Raw,
  ElevenLabs.OpenAiSessionConfigInputToolsItem
> = openAiSessionConfigInputToolsItemResponse;

export declare namespace OpenAiSessionConfigInputToolsItem {
  export type Raw =
    | OpenAiSessionConfigInputToolsItem.Function
    | OpenAiSessionConfigInputToolsItem.Mcp;

  export interface Function extends _OpenAiFunctionTool.Raw {
    type: 'function';
  }
  export interface Mcp extends _OpenAimcpTool.Raw {
    type: 'mcp';
  }
}
