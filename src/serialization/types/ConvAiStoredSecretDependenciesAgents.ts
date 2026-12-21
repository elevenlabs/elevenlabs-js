import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { convAiStoredSecretDependenciesAgentsItem } from '../../api/types/ConvAiStoredSecretDependenciesAgentsItem';
import type { ConvAiStoredSecretDependenciesAgentsItem } from './ConvAiStoredSecretDependenciesAgentsItem';

export const ConvAiStoredSecretDependenciesAgents: core.serialization.Schema<
  ConvAiStoredSecretDependenciesAgents.Raw,
  ElevenLabs.ConvAiStoredSecretDependenciesAgents
> = core.serialization.list(
  core.serialization.lazy(() => convAiStoredSecretDependenciesAgentsItem),
);

export declare namespace ConvAiStoredSecretDependenciesAgents {
  export type Raw = ConvAiStoredSecretDependenciesAgentsItem.Raw[];
}
