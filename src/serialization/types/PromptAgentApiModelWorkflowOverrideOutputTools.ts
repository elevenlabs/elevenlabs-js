import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { promptAgentApiModelWorkflowOverrideOutputToolsItem } from '../../api/types/PromptAgentApiModelWorkflowOverrideOutputToolsItem';
import type { PromptAgentApiModelWorkflowOverrideOutputToolsItem } from './PromptAgentApiModelWorkflowOverrideOutputToolsItem';

export const PromptAgentApiModelWorkflowOverrideOutputTools: core.serialization.Schema<
  PromptAgentApiModelWorkflowOverrideOutputTools.Raw,
  ElevenLabs.PromptAgentApiModelWorkflowOverrideOutputTools
> = core.serialization.list(
  core.serialization.lazy(() => promptAgentApiModelWorkflowOverrideOutputToolsItem),
);

export declare namespace PromptAgentApiModelWorkflowOverrideOutputTools {
  export type Raw = PromptAgentApiModelWorkflowOverrideOutputToolsItem.Raw[];
}
