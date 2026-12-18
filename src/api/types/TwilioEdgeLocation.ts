import * as core from '../../core';

export const TwilioEdgeLocation = {
  Ashburn: 'ashburn',
  Dublin: 'dublin',
  Frankfurt: 'frankfurt',
  SaoPaulo: 'sao-paulo',
  Singapore: 'singapore',
  Sydney: 'sydney',
  Tokyo: 'tokyo',
  Umatilla: 'umatilla',
  Roaming: 'roaming',
} as const;

export type TwilioEdgeLocation = (typeof TwilioEdgeLocation)[keyof typeof TwilioEdgeLocation];

export const twilioEdgeLocation: core.serialization.Schema<any, TwilioEdgeLocation> =
  core.serialization.enum_([
    'ashburn',
    'dublin',
    'frankfurt',
    'sao-paulo',
    'singapore',
    'sydney',
    'tokyo',
    'umatilla',
    'roaming',
  ]);
