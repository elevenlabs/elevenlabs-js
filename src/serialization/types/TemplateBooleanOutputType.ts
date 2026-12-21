import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateBooleanOutputType } from '../../api/types/TemplateBooleanOutputType';

export const TemplateBooleanOutputType: core.serialization.Schema<
  TemplateBooleanOutputType.Raw,
  ElevenLabs.TemplateBooleanOutputType
> = templateBooleanOutputType;

export declare namespace TemplateBooleanOutputType {
  export type Raw = 'boolean';
}
