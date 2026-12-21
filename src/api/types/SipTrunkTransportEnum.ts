import * as core from '../../core';

export const SipTrunkTransportEnum = {
  Auto: 'auto',
  Udp: 'udp',
  Tcp: 'tcp',
  Tls: 'tls',
} as const;

export type SipTrunkTransportEnum =
  (typeof SipTrunkTransportEnum)[keyof typeof SipTrunkTransportEnum];

export const sipTrunkTransportEnum: core.serialization.Schema<any, SipTrunkTransportEnum> =
  core.serialization.enum_(['auto', 'udp', 'tcp', 'tls']);
