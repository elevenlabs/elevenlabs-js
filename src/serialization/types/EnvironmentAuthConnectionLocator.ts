import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentAuthConnectionLocatorRequest,
  environmentAuthConnectionLocatorResponse,
} from '../../api/types/EnvironmentAuthConnectionLocator';

export const EnvironmentAuthConnectionLocator: core.serialization.Schema<
  EnvironmentAuthConnectionLocator.Raw,
  ElevenLabs.EnvironmentAuthConnectionLocator
> = environmentAuthConnectionLocatorResponse;

export declare namespace EnvironmentAuthConnectionLocator {
  export interface Raw {
    env_var_label: string;
  }
}
