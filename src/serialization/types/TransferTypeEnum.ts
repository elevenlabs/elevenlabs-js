import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferTypeEnum } from '../../api/types/TransferTypeEnum';

export const TransferTypeEnum: core.serialization.Schema<
  TransferTypeEnum.Raw,
  ElevenLabs.TransferTypeEnum
> = transferTypeEnum;

export declare namespace TransferTypeEnum {
  export type Raw = 'blind' | 'conference' | 'sip_refer';
}
