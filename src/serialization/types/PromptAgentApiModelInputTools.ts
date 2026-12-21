import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { promptAgentApiModelInputToolsItem } from '../../api/types/PromptAgentApiModelInputToolsItem';
import type { PromptAgentApiModelInputToolsItem } from './PromptAgentApiModelInputToolsItem';

export const PromptAgentApiModelInputTools: core.serialization.Schema<
  PromptAgentApiModelInputTools.Raw,
  ElevenLabs.PromptAgentApiModelInputTools
> = core.serialization.list(core.serialization.lazy(() => promptAgentApiModelInputToolsItem));

export declare namespace PromptAgentApiModelInputTools {
  export type Raw = PromptAgentApiModelInputToolsItem.Raw[];
}
