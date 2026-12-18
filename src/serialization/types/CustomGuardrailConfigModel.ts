import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { customGuardrailConfigModel } from '../../api/types/CustomGuardrailConfigModel';

export const CustomGuardrailConfigModel: core.serialization.Schema<
  CustomGuardrailConfigModel.Raw,
  ElevenLabs.CustomGuardrailConfigModel
> = customGuardrailConfigModel;

export declare namespace CustomGuardrailConfigModel {
  export type Raw =
    | 'gemini-2.5-flash-lite'
    | 'gemini-2.5-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.5-flash'
    | 'claude-haiku-4-5'
    | 'claude-sonnet-4-6'
    | 'gpt-5.4-nano'
    | 'gpt-5.4-mini';
}
