import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getAgentSubagentDependentsResponseModelAgentsItem } from '../../api/types/GetAgentSubagentDependentsResponseModelAgentsItem';
import type { GetAgentSubagentDependentsResponseModelAgentsItem } from './GetAgentSubagentDependentsResponseModelAgentsItem';

export const GetAgentSubagentDependentsResponseModelAgents: core.serialization.Schema<
  GetAgentSubagentDependentsResponseModelAgents.Raw,
  ElevenLabs.GetAgentSubagentDependentsResponseModelAgents
> = core.serialization.list(
  core.serialization.lazy(() => getAgentSubagentDependentsResponseModelAgentsItem),
);

export declare namespace GetAgentSubagentDependentsResponseModelAgents {
  export type Raw = GetAgentSubagentDependentsResponseModelAgentsItem.Raw[];
}
