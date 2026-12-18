import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { convAiStoredSecretDependenciesMcpServersItem } from '../../api/types/ConvAiStoredSecretDependenciesMcpServersItem';
import type { ConvAiStoredSecretDependenciesMcpServersItem } from './ConvAiStoredSecretDependenciesMcpServersItem';

export const ConvAiStoredSecretDependenciesMcpServers: core.serialization.Schema<
  ConvAiStoredSecretDependenciesMcpServers.Raw,
  ElevenLabs.ConvAiStoredSecretDependenciesMcpServers
> = core.serialization.list(
  core.serialization.lazy(() => convAiStoredSecretDependenciesMcpServersItem),
);

export declare namespace ConvAiStoredSecretDependenciesMcpServers {
  export type Raw = ConvAiStoredSecretDependenciesMcpServersItem.Raw[];
}
