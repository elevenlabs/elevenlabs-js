import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getToolDependentAgentsResponseModelAgentsItem } from '../../api/types/GetToolDependentAgentsResponseModelAgentsItem';
import type { GetToolDependentAgentsResponseModelAgentsItem } from './GetToolDependentAgentsResponseModelAgentsItem';

export const GetToolDependentAgentsResponseModelAgents: core.serialization.Schema<
  GetToolDependentAgentsResponseModelAgents.Raw,
  ElevenLabs.GetToolDependentAgentsResponseModelAgents
> = core.serialization.list(
  core.serialization.lazy(() => getToolDependentAgentsResponseModelAgentsItem),
);

export declare namespace GetToolDependentAgentsResponseModelAgents {
  export type Raw = GetToolDependentAgentsResponseModelAgentsItem.Raw[];
}
