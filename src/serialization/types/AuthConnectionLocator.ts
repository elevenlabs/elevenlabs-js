import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  authConnectionLocatorRequest,
  authConnectionLocatorResponse,
} from '../../api/types/AuthConnectionLocator';

export const AuthConnectionLocator: core.serialization.Schema<
  AuthConnectionLocator.Raw,
  ElevenLabs.AuthConnectionLocator
> = authConnectionLocatorResponse;

export declare namespace AuthConnectionLocator {
  export interface Raw {
    auth_connection_id: string;
  }
}
