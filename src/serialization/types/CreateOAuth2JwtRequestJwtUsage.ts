import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createOAuth2JwtRequestJwtUsage } from '../../api/types/CreateOAuth2JwtRequestJwtUsage';

export const CreateOAuth2JwtRequestJwtUsage: core.serialization.Schema<
  CreateOAuth2JwtRequestJwtUsage.Raw,
  ElevenLabs.CreateOAuth2JwtRequestJwtUsage
> = createOAuth2JwtRequestJwtUsage;

export declare namespace CreateOAuth2JwtRequestJwtUsage {
  export type Raw = 'authorization_grant' | 'client_authentication';
}
