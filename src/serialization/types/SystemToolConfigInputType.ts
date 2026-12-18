import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { systemToolConfigInputType } from '../../api/types/SystemToolConfigInputType';

export const SystemToolConfigInputType: core.serialization.Schema<
  SystemToolConfigInputType.Raw,
  ElevenLabs.SystemToolConfigInputType
> = systemToolConfigInputType;

export declare namespace SystemToolConfigInputType {
  export type Raw = 'system';
}
