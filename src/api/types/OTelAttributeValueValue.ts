import * as core from '../../core';

export type OTelAttributeValueValue = string | boolean | number;

export const oTelAttributeValueValue: core.serialization.Schema<any, OTelAttributeValueValue> =
  core.serialization.undiscriminatedUnion([
    core.serialization.string(),
    core.serialization.boolean(),
    core.serialization.number(),
  ]);
export const oTelAttributeValueValueResponse = oTelAttributeValueValue;
export const oTelAttributeValueValueRequest = oTelAttributeValueValue;
