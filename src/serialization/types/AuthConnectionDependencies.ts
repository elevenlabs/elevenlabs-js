import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  authConnectionDependenciesRequest,
  authConnectionDependenciesResponse,
} from '../../api/types/AuthConnectionDependencies';
import type { AuthConnectionDependenciesMcpServersItem } from './AuthConnectionDependenciesMcpServersItem';
import type { AuthConnectionDependenciesToolsItem } from './AuthConnectionDependenciesToolsItem';
import type { DependentEnvironmentVariableIdentifier } from './DependentEnvironmentVariableIdentifier';
import type { DependentIntegrationConnectionIdentifier } from './DependentIntegrationConnectionIdentifier';

export const AuthConnectionDependencies: core.serialization.Schema<
  AuthConnectionDependencies.Raw,
  ElevenLabs.AuthConnectionDependencies
> = authConnectionDependenciesResponse;

export declare namespace AuthConnectionDependencies {
  export interface Raw {
    tools?: AuthConnectionDependenciesToolsItem.Raw[] | null;
    mcp_servers?: AuthConnectionDependenciesMcpServersItem.Raw[] | null;
    integration_connections?: DependentIntegrationConnectionIdentifier.Raw[] | null;
    environment_variables?: DependentEnvironmentVariableIdentifier.Raw[] | null;
  }
}
