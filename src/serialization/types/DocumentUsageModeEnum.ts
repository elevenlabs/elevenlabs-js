import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { documentUsageModeEnum } from '../../api/types/DocumentUsageModeEnum';

export const DocumentUsageModeEnum: core.serialization.Schema<
  DocumentUsageModeEnum.Raw,
  ElevenLabs.DocumentUsageModeEnum
> = documentUsageModeEnum;

export declare namespace DocumentUsageModeEnum {
  export type Raw = 'prompt' | 'auto';
}
