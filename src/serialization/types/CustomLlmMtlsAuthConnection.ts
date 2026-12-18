import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customLlmMtlsAuthConnectionRequest,
  customLlmMtlsAuthConnectionResponse,
} from '../../api/types/CustomLlmMtlsAuthConnection';
import type { AuthConnectionLocator } from './AuthConnectionLocator';
import type { EnvironmentAuthConnectionLocator } from './EnvironmentAuthConnectionLocator';

export const CustomLlmMtlsAuthConnection: core.serialization.Schema<
  CustomLlmMtlsAuthConnection.Raw,
  ElevenLabs.CustomLlmMtlsAuthConnection
> = customLlmMtlsAuthConnectionResponse;

export declare namespace CustomLlmMtlsAuthConnection {
  export type Raw = AuthConnectionLocator.Raw | EnvironmentAuthConnectionLocator.Raw;
}
