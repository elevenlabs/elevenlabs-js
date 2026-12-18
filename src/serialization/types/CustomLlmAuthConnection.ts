import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customLlmAuthConnectionRequest,
  customLlmAuthConnectionResponse,
} from '../../api/types/CustomLlmAuthConnection';
import type { AuthConnectionLocator } from './AuthConnectionLocator';
import type { EnvironmentAuthConnectionLocator } from './EnvironmentAuthConnectionLocator';

export const CustomLlmAuthConnection: core.serialization.Schema<
  CustomLlmAuthConnection.Raw,
  ElevenLabs.CustomLlmAuthConnection
> = customLlmAuthConnectionResponse;

export declare namespace CustomLlmAuthConnection {
  export type Raw = AuthConnectionLocator.Raw | EnvironmentAuthConnectionLocator.Raw;
}
