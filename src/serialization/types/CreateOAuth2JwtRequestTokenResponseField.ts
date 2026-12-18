import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createOAuth2JwtRequestTokenResponseField } from '../../api/types/CreateOAuth2JwtRequestTokenResponseField';

export const CreateOAuth2JwtRequestTokenResponseField: core.serialization.Schema<
  CreateOAuth2JwtRequestTokenResponseField.Raw,
  ElevenLabs.CreateOAuth2JwtRequestTokenResponseField
> = createOAuth2JwtRequestTokenResponseField;

export declare namespace CreateOAuth2JwtRequestTokenResponseField {
  export type Raw = 'access_token' | 'id_token';
}
