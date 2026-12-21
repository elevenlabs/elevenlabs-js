import * as core from '../../core';
import { SpeechEnginePublicJwkKty, speechEnginePublicJwkKty } from './SpeechEnginePublicJwkKty';
import { SpeechEnginePublicJwkAlg, speechEnginePublicJwkAlg } from './SpeechEnginePublicJwkAlg';
import { SpeechEnginePublicJwkUse, speechEnginePublicJwkUse } from './SpeechEnginePublicJwkUse';

/**
 * RFC 9964 public AKP JWK for verifying upstream Speech Engine ML-DSA-44 JWTs.
 */
export interface SpeechEnginePublicJwk {
  /** Key identifier matching the JWT header `kid`. */
  kid: string;
  /** JSON Web Key type (RFC 9964 Algorithm Key Pair). */
  kty?: SpeechEnginePublicJwkKty;
  /** JWT signing algorithm (NIST FIPS 204 / RFC 9964). */
  alg?: SpeechEnginePublicJwkAlg;
  /** Public key use. */
  use?: SpeechEnginePublicJwkUse;
  /** Base64url-encoded 1,312-byte ML-DSA-44 public key (NIST FIPS 204 / RFC 9964). */
  pub: string;
}
/**
 * zurg schema for the SpeechEnginePublicJwk model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechEnginePublicJwk: core.serialization.Schema<any, SpeechEnginePublicJwk> =
  core.serialization.object({
    kid: core.serialization.string(),
    kty: core.serialization.lazy(() => speechEnginePublicJwkKty).optional(),
    alg: core.serialization.lazy(() => speechEnginePublicJwkAlg).optional(),
    use: core.serialization.lazy(() => speechEnginePublicJwkUse).optional(),
    pub: core.serialization.string(),
  });
export const speechEnginePublicJwkResponse = speechEnginePublicJwk;
export const speechEnginePublicJwkRequest = speechEnginePublicJwk;
