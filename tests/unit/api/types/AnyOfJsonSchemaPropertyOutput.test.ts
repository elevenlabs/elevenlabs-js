import { describe, it, expect } from '@jest/globals';
import {
  anyOfJsonSchemaPropertyOutput,
  anyOfJsonSchemaPropertyOutputRequest,
  anyOfJsonSchemaPropertyOutputResponse,
} from '../../../../src/api/types/AnyOfJsonSchemaPropertyOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AnyOfJsonSchemaPropertyOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      anyOf: [
        {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          type: 'object',
          required: ['test-value'],
          properties: {
            key: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValuesDynamicVariable: 'test-value',
              isOmitted: true,
            },
          },
          requiredConstraints: {},
          additionalProperties: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
      ],
      discriminator: 'test-value',
      description: 'test-value',
    } as never;
    const wire = anyOfJsonSchemaPropertyOutputRequest.jsonOrThrow(value);
    const roundTripped = anyOfJsonSchemaPropertyOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      anyOf: [
        {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          type: 'object',
          required: ['test-value'],
          properties: {
            key: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValuesDynamicVariable: 'test-value',
              isOmitted: true,
            },
          },
          requiredConstraints: {},
          additionalProperties: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
      ],
      discriminator: 'test-value',
    } as never;
    const wire = anyOfJsonSchemaPropertyOutputRequest.jsonOrThrow(value);
    const roundTripped = anyOfJsonSchemaPropertyOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string discriminator', () => {
    const value = {
      anyOf: [
        {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          type: 'object',
          required: ['test-value'],
          properties: {
            key: {
              type: 'boolean',
              description: 'test-value',
              enum: ['test-value'],
              isSystemProvided: true,
              dynamicVariable: 'test-value',
              allowedValuesDynamicVariable: 'test-value',
              isOmitted: true,
            },
          },
          requiredConstraints: {},
          additionalProperties: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
      ],
      discriminator: 42,
      description: 'test-value',
    } as unknown;
    expect(() => anyOfJsonSchemaPropertyOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
