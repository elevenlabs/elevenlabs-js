import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { promptAgentApiModelWorkflowOverrideInputToolsItem } from '../../api/types/PromptAgentApiModelWorkflowOverrideInputToolsItem';
import type { PromptAgentApiModelWorkflowOverrideInputToolsItem } from './PromptAgentApiModelWorkflowOverrideInputToolsItem';

export const PromptAgentApiModelWorkflowOverrideInputTools: core.serialization.Schema<
  PromptAgentApiModelWorkflowOverrideInputTools.Raw,
  ElevenLabs.PromptAgentApiModelWorkflowOverrideInputTools
> = core.serialization.list(
  core.serialization.lazy(() => promptAgentApiModelWorkflowOverrideInputToolsItem),
);

export declare namespace PromptAgentApiModelWorkflowOverrideInputTools {
  export type Raw = PromptAgentApiModelWorkflowOverrideInputToolsItem.Raw[];
}
