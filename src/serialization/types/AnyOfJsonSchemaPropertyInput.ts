import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  anyOfJsonSchemaPropertyInputRequest,
  anyOfJsonSchemaPropertyInputResponse,
} from '../../api/types/AnyOfJsonSchemaPropertyInput';
import type { ObjectJsonSchemaPropertyInput } from './ObjectJsonSchemaPropertyInput';

export const AnyOfJsonSchemaPropertyInput: core.serialization.Schema<
  AnyOfJsonSchemaPropertyInput.Raw,
  ElevenLabs.AnyOfJsonSchemaPropertyInput
> = anyOfJsonSchemaPropertyInputResponse;

export declare namespace AnyOfJsonSchemaPropertyInput {
  export interface Raw {
    any_of: ObjectJsonSchemaPropertyInput.Raw[];
    discriminator: string;
    description?: string | null;
  }
}
