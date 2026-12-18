import * as core from '../../core';
import { OTelAttributeValueValue, oTelAttributeValueValue } from './OTelAttributeValueValue';

export interface OTelAttribute {
  key: string;
  value: Record<string, OTelAttributeValueValue>;
}
/**
 * zurg schema for the OTelAttribute model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oTelAttribute: core.serialization.Schema<any, OTelAttribute> =
  core.serialization.object({
    key: core.serialization.string(),
    value: core.serialization.record(
      core.serialization.string(),
      core.serialization.lazy(() => oTelAttributeValueValue),
    ),
  });
export const oTelAttributeResponse = oTelAttribute;
export const oTelAttributeRequest = oTelAttribute;
