import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { systemToolConfigOutputType } from '../../api/types/SystemToolConfigOutputType';

export const SystemToolConfigOutputType: core.serialization.Schema<
  SystemToolConfigOutputType.Raw,
  ElevenLabs.SystemToolConfigOutputType
> = systemToolConfigOutputType;

export declare namespace SystemToolConfigOutputType {
  export type Raw = 'system';
}
