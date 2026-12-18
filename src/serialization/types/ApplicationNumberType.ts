import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { applicationNumberType } from '../../api/types/ApplicationNumberType';

export const ApplicationNumberType: core.serialization.Schema<
  ApplicationNumberType.Raw,
  ElevenLabs.ApplicationNumberType
> = applicationNumberType;

export declare namespace ApplicationNumberType {
  export type Raw = 'local' | 'mobile';
}
