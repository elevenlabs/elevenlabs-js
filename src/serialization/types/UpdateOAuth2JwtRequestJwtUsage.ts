import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateOAuth2JwtRequestJwtUsage } from '../../api/types/UpdateOAuth2JwtRequestJwtUsage';

export const UpdateOAuth2JwtRequestJwtUsage: core.serialization.Schema<
  UpdateOAuth2JwtRequestJwtUsage.Raw,
  ElevenLabs.UpdateOAuth2JwtRequestJwtUsage
> = updateOAuth2JwtRequestJwtUsage;

export declare namespace UpdateOAuth2JwtRequestJwtUsage {
  export type Raw = 'authorization_grant' | 'client_authentication';
}
