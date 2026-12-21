import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { authorizationMethod } from '../../api/types/AuthorizationMethod';

export const AuthorizationMethod: core.serialization.Schema<
  AuthorizationMethod.Raw,
  ElevenLabs.AuthorizationMethod
> = authorizationMethod;

export declare namespace AuthorizationMethod {
  export type Raw =
    | 'invalid'
    | 'public'
    | 'authorization_header'
    | 'signed_url'
    | 'shareable_link'
    | 'livekit_token'
    | 'livekit_token_website'
    | 'genesys_api_key'
    | 'avaya_api_key'
    | 'audiocodes_api_key'
    | 'whatsapp'
    | 'sms';
}
