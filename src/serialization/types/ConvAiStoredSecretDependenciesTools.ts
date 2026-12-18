import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { convAiStoredSecretDependenciesToolsItem } from '../../api/types/ConvAiStoredSecretDependenciesToolsItem';
import type { ConvAiStoredSecretDependenciesToolsItem } from './ConvAiStoredSecretDependenciesToolsItem';

export const ConvAiStoredSecretDependenciesTools: core.serialization.Schema<
  ConvAiStoredSecretDependenciesTools.Raw,
  ElevenLabs.ConvAiStoredSecretDependenciesTools
> = core.serialization.list(core.serialization.lazy(() => convAiStoredSecretDependenciesToolsItem));

export declare namespace ConvAiStoredSecretDependenciesTools {
  export type Raw = ConvAiStoredSecretDependenciesToolsItem.Raw[];
}
