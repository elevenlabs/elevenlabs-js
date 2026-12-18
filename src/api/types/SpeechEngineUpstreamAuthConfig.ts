import * as core from '../../core';
import { SpeechEnginePublicJwk, speechEnginePublicJwk } from './SpeechEnginePublicJwk';

/**
 * Public verification metadata for authenticating inbound Speech Engine connections from ElevenLabs.
 */
export interface SpeechEngineUpstreamAuthConfig {
  /** Expected JWT `iss` claim for `X-ElevenLabs-Speech-Engine-Signature` tokens minted by this stack for the workspace. */
  issuer?: string;
  /** Active ML-DSA-44 public JWKs (RFC 9964 `kty: AKP`) used to verify the ML-DSA-44 JWT carried in the `X-ElevenLabs-Speech-Engine-Signature` header on inbound Speech Engine WebSocket connections. */
  keys?: SpeechEnginePublicJwk[];
}
/**
 * zurg schema for the SpeechEngineUpstreamAuthConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechEngineUpstreamAuthConfig: core.serialization.Schema<
  any,
  SpeechEngineUpstreamAuthConfig
> = core.serialization.object({
  issuer: core.serialization.string().optional(),
  keys: core.serialization.list(core.serialization.lazy(() => speechEnginePublicJwk)).optional(),
});
export const speechEngineUpstreamAuthConfigResponse = speechEngineUpstreamAuthConfig;
export const speechEngineUpstreamAuthConfigRequest = speechEngineUpstreamAuthConfig;
