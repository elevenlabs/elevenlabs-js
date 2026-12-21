import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateOAuth2JwtRequestAlgorithm } from '../../api/types/UpdateOAuth2JwtRequestAlgorithm';

export const UpdateOAuth2JwtRequestAlgorithm: core.serialization.Schema<
  UpdateOAuth2JwtRequestAlgorithm.Raw,
  ElevenLabs.UpdateOAuth2JwtRequestAlgorithm
> = updateOAuth2JwtRequestAlgorithm;

export declare namespace UpdateOAuth2JwtRequestAlgorithm {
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
