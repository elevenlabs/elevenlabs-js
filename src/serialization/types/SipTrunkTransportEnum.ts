import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipTrunkTransportEnum } from '../../api/types/SipTrunkTransportEnum';

export const SipTrunkTransportEnum: core.serialization.Schema<
  SipTrunkTransportEnum.Raw,
  ElevenLabs.SipTrunkTransportEnum
> = sipTrunkTransportEnum;

export declare namespace SipTrunkTransportEnum {
  export type Raw = 'auto' | 'udp' | 'tcp' | 'tls';
}
