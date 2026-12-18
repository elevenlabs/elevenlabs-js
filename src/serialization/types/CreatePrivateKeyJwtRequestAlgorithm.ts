import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createPrivateKeyJwtRequestAlgorithm } from '../../api/types/CreatePrivateKeyJwtRequestAlgorithm';

export const CreatePrivateKeyJwtRequestAlgorithm: core.serialization.Schema<
  CreatePrivateKeyJwtRequestAlgorithm.Raw,
  ElevenLabs.CreatePrivateKeyJwtRequestAlgorithm
> = createPrivateKeyJwtRequestAlgorithm;

export declare namespace CreatePrivateKeyJwtRequestAlgorithm {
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
