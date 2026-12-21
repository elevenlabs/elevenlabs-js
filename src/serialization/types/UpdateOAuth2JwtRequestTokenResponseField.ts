import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateOAuth2JwtRequestTokenResponseField } from '../../api/types/UpdateOAuth2JwtRequestTokenResponseField';

export const UpdateOAuth2JwtRequestTokenResponseField: core.serialization.Schema<
  UpdateOAuth2JwtRequestTokenResponseField.Raw,
  ElevenLabs.UpdateOAuth2JwtRequestTokenResponseField
> = updateOAuth2JwtRequestTokenResponseField;

export declare namespace UpdateOAuth2JwtRequestTokenResponseField {
  export type Raw = 'access_token' | 'id_token';
}
