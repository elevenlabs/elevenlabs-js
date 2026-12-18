import * as core from '../../core';

export const AuthorizationMethod = {
  Invalid: 'invalid',
  Public: 'public',
  AuthorizationHeader: 'authorization_header',
  SignedUrl: 'signed_url',
  ShareableLink: 'shareable_link',
  LivekitToken: 'livekit_token',
  LivekitTokenWebsite: 'livekit_token_website',
  GenesysApiKey: 'genesys_api_key',
  AvayaApiKey: 'avaya_api_key',
  AudiocodesApiKey: 'audiocodes_api_key',
  Whatsapp: 'whatsapp',
  Sms: 'sms',
} as const;

export type AuthorizationMethod = (typeof AuthorizationMethod)[keyof typeof AuthorizationMethod];

export const authorizationMethod: core.serialization.Schema<any, AuthorizationMethod> =
  core.serialization.enum_([
    'invalid',
    'public',
    'authorization_header',
    'signed_url',
    'shareable_link',
    'livekit_token',
    'livekit_token_website',
    'genesys_api_key',
    'avaya_api_key',
    'audiocodes_api_key',
    'whatsapp',
    'sms',
  ]);
