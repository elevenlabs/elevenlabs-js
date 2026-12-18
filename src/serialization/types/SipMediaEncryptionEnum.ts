import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipMediaEncryptionEnum } from '../../api/types/SipMediaEncryptionEnum';

export const SipMediaEncryptionEnum: core.serialization.Schema<
  SipMediaEncryptionEnum.Raw,
  ElevenLabs.SipMediaEncryptionEnum
> = sipMediaEncryptionEnum;

export declare namespace SipMediaEncryptionEnum {
  export type Raw = 'disabled' | 'allowed' | 'required';
}
