import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { authConnectionDependenciesMcpServersItem } from '../../api/types/AuthConnectionDependenciesMcpServersItem';
import type { AuthConnectionDependenciesMcpServersItem } from './AuthConnectionDependenciesMcpServersItem';

export const AuthConnectionDependenciesMcpServers: core.serialization.Schema<
  AuthConnectionDependenciesMcpServers.Raw,
  ElevenLabs.AuthConnectionDependenciesMcpServers
> = core.serialization.list(
  core.serialization.lazy(() => authConnectionDependenciesMcpServersItem),
);

export declare namespace AuthConnectionDependenciesMcpServers {
  export type Raw = AuthConnectionDependenciesMcpServersItem.Raw[];
}
