import * as core from '../../core';
import {
  ObjectJsonSchemaPropertyOutput,
  objectJsonSchemaPropertyOutput,
} from './ObjectJsonSchemaPropertyOutput';

export interface AnyOfJsonSchemaPropertyOutput {
  /** The object shapes the value can take. */
  anyOf: ObjectJsonSchemaPropertyOutput[];
  /** The property every branch declares as a required string with a single enum value; that value names the branch. */
  discriminator: string;
  /** What the value is, for the LLM. */
  description?: string;
}
const _anyOfJsonSchemaPropertyOutput = core.serialization.object({
  discriminator: core.serialization.string(),
  description: core.serialization.string().optional(),
});
export const anyOfJsonSchemaPropertyOutput: core.serialization.Schema<
  any,
  AnyOfJsonSchemaPropertyOutput
> = core.serialization.lazyObject(() =>
  _anyOfJsonSchemaPropertyOutput.extend(
    core.serialization.object({
      anyOf: core.serialization.property(
        'any_of',
        core.serialization.list(core.serialization.lazy(() => objectJsonSchemaPropertyOutput)),
      ),
    }),
  ),
);
export const anyOfJsonSchemaPropertyOutputResponse = anyOfJsonSchemaPropertyOutput;
export const anyOfJsonSchemaPropertyOutputRequest = anyOfJsonSchemaPropertyOutput;
