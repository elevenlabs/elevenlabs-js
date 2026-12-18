import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oAuth2JwtResponseAlgorithm } from '../../api/types/OAuth2JwtResponseAlgorithm';

export const OAuth2JwtResponseAlgorithm: core.serialization.Schema<
  OAuth2JwtResponseAlgorithm.Raw,
  ElevenLabs.OAuth2JwtResponseAlgorithm
> = oAuth2JwtResponseAlgorithm;

export declare namespace OAuth2JwtResponseAlgorithm {
  export type Raw =
    | 'HS256'
    | 'HS384'
    | 'HS512'
    | 'RS256'
    | 'RS384'
    | 'RS512'
    | 'PS256'
    | 'PS384'
    | 'PS512';
}
