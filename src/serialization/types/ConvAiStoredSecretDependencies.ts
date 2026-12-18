import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiStoredSecretDependenciesRequest,
  convAiStoredSecretDependenciesResponse,
} from '../../api/types/ConvAiStoredSecretDependencies';
import type { ConvAiStoredSecretDependenciesAgentsItem } from './ConvAiStoredSecretDependenciesAgentsItem';
import type { ConvAiStoredSecretDependenciesMcpServersItem } from './ConvAiStoredSecretDependenciesMcpServersItem';
import type { ConvAiStoredSecretDependenciesToolsItem } from './ConvAiStoredSecretDependenciesToolsItem';
import type { DependentPhoneNumberIdentifier } from './DependentPhoneNumberIdentifier';
import type { SecretDependencyType } from './SecretDependencyType';

export const ConvAiStoredSecretDependencies: core.serialization.Schema<
  ConvAiStoredSecretDependencies.Raw,
  ElevenLabs.ConvAiStoredSecretDependencies
> = convAiStoredSecretDependenciesResponse;

export declare namespace ConvAiStoredSecretDependencies {
  export interface Raw {
    tools: ConvAiStoredSecretDependenciesToolsItem.Raw[];
    tools_has_more?: boolean | null;
    agents: ConvAiStoredSecretDependenciesAgentsItem.Raw[];
    agents_has_more?: boolean | null;
    phone_numbers?: DependentPhoneNumberIdentifier.Raw[] | null;
    phone_numbers_has_more?: boolean | null;
    mcp_servers?: ConvAiStoredSecretDependenciesMcpServersItem.Raw[] | null;
    others: SecretDependencyType.Raw[];
  }
}
