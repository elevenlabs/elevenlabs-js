import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { privateKeyJwtResponseAlgorithm } from '../../api/types/PrivateKeyJwtResponseAlgorithm';

export const PrivateKeyJwtResponseAlgorithm: core.serialization.Schema<
  PrivateKeyJwtResponseAlgorithm.Raw,
  ElevenLabs.PrivateKeyJwtResponseAlgorithm
> = privateKeyJwtResponseAlgorithm;

export declare namespace PrivateKeyJwtResponseAlgorithm {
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
