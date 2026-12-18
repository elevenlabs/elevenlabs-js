import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { promptAgentApiModelOutputToolsItem } from '../../api/types/PromptAgentApiModelOutputToolsItem';
import type { PromptAgentApiModelOutputToolsItem } from './PromptAgentApiModelOutputToolsItem';

export const PromptAgentApiModelOutputTools: core.serialization.Schema<
  PromptAgentApiModelOutputTools.Raw,
  ElevenLabs.PromptAgentApiModelOutputTools
> = core.serialization.list(core.serialization.lazy(() => promptAgentApiModelOutputToolsItem));

export declare namespace PromptAgentApiModelOutputTools {
  export type Raw = PromptAgentApiModelOutputToolsItem.Raw[];
}
