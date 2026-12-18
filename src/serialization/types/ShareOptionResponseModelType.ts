import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { shareOptionResponseModelType } from '../../api/types/ShareOptionResponseModelType';

export const ShareOptionResponseModelType: core.serialization.Schema<
  ShareOptionResponseModelType.Raw,
  ElevenLabs.ShareOptionResponseModelType
> = shareOptionResponseModelType;

export declare namespace ShareOptionResponseModelType {
  export type Raw = 'user' | 'group' | 'key';
}
