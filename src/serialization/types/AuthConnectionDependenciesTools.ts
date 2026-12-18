import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { authConnectionDependenciesToolsItem } from '../../api/types/AuthConnectionDependenciesToolsItem';
import type { AuthConnectionDependenciesToolsItem } from './AuthConnectionDependenciesToolsItem';

export const AuthConnectionDependenciesTools: core.serialization.Schema<
  AuthConnectionDependenciesTools.Raw,
  ElevenLabs.AuthConnectionDependenciesTools
> = core.serialization.list(core.serialization.lazy(() => authConnectionDependenciesToolsItem));

export declare namespace AuthConnectionDependenciesTools {
  export type Raw = AuthConnectionDependenciesToolsItem.Raw[];
}
