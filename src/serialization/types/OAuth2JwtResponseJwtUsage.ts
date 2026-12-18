import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oAuth2JwtResponseJwtUsage } from '../../api/types/OAuth2JwtResponseJwtUsage';

export const OAuth2JwtResponseJwtUsage: core.serialization.Schema<
  OAuth2JwtResponseJwtUsage.Raw,
  ElevenLabs.OAuth2JwtResponseJwtUsage
> = oAuth2JwtResponseJwtUsage;

export declare namespace OAuth2JwtResponseJwtUsage {
  export type Raw = 'authorization_grant' | 'client_authentication';
}
