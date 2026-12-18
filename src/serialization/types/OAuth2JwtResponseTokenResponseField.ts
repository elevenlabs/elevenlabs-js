import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oAuth2JwtResponseTokenResponseField } from '../../api/types/OAuth2JwtResponseTokenResponseField';

export const OAuth2JwtResponseTokenResponseField: core.serialization.Schema<
  OAuth2JwtResponseTokenResponseField.Raw,
  ElevenLabs.OAuth2JwtResponseTokenResponseField
> = oAuth2JwtResponseTokenResponseField;

export declare namespace OAuth2JwtResponseTokenResponseField {
  export type Raw = 'access_token' | 'id_token';
}
