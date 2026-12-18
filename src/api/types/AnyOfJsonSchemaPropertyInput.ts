import * as core from '../../core';
import {
  ObjectJsonSchemaPropertyInput,
  objectJsonSchemaPropertyInput,
} from './ObjectJsonSchemaPropertyInput';

export interface AnyOfJsonSchemaPropertyInput {
  /** The object shapes the value can take. */
  anyOf: ObjectJsonSchemaPropertyInput[];
  /** The property every branch declares as a required string with a single enum value; that value names the branch. */
  discriminator: string;
  /** What the value is, for the LLM. */
  description?: string;
}
const _anyOfJsonSchemaPropertyInput = core.serialization.object({
  discriminator: core.serialization.string(),
  description: core.serialization.string().optional(),
});
export const anyOfJsonSchemaPropertyInput: core.serialization.Schema<
  any,
  AnyOfJsonSchemaPropertyInput
> = core.serialization.lazyObject(() =>
  _anyOfJsonSchemaPropertyInput.extend(
    core.serialization.object({
      anyOf: core.serialization.property(
        'any_of',
        core.serialization.list(core.serialization.lazy(() => objectJsonSchemaPropertyInput)),
      ),
    }),
  ),
);
export const anyOfJsonSchemaPropertyInputResponse = anyOfJsonSchemaPropertyInput;
export const anyOfJsonSchemaPropertyInputRequest = anyOfJsonSchemaPropertyInput;
