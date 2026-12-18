import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  anyOfJsonSchemaPropertyOutputRequest,
  anyOfJsonSchemaPropertyOutputResponse,
} from '../../api/types/AnyOfJsonSchemaPropertyOutput';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';

export const AnyOfJsonSchemaPropertyOutput: core.serialization.Schema<
  AnyOfJsonSchemaPropertyOutput.Raw,
  ElevenLabs.AnyOfJsonSchemaPropertyOutput
> = anyOfJsonSchemaPropertyOutputResponse;

export declare namespace AnyOfJsonSchemaPropertyOutput {
  export interface Raw {
    any_of: ObjectJsonSchemaPropertyOutput.Raw[];
    discriminator: string;
    description?: string | null;
  }
}
