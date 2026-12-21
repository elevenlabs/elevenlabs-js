import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { base64FileSourceType } from '../../api/types/Base64FileSourceType';

export const Base64FileSourceType: core.serialization.Schema<
  Base64FileSourceType.Raw,
  ElevenLabs.Base64FileSourceType
> = base64FileSourceType;

export declare namespace Base64FileSourceType {
  export type Raw = 'base64';
}
