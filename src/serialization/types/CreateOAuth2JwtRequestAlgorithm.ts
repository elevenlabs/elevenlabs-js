import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createOAuth2JwtRequestAlgorithm } from '../../api/types/CreateOAuth2JwtRequestAlgorithm';

export const CreateOAuth2JwtRequestAlgorithm: core.serialization.Schema<
  CreateOAuth2JwtRequestAlgorithm.Raw,
  ElevenLabs.CreateOAuth2JwtRequestAlgorithm
> = createOAuth2JwtRequestAlgorithm;

export declare namespace CreateOAuth2JwtRequestAlgorithm {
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
