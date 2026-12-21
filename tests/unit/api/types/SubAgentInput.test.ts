import { describe, it, expect } from '@jest/globals';
import {
  subAgentInput,
  subAgentInputRequest,
  subAgentInputResponse,
} from '../../../../src/api/types/SubAgentInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubAgentInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      executionMode: 'immediate',
      timeoutSecs: 10,
      agentId: 'test-value',
      branchId: 'test-value',
      description: 'test-value',
      parameters: {
        propertyKind: 'array',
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
    } as never;
    const wire = subAgentInputRequest.jsonOrThrow(value);
    const roundTripped = subAgentInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
    const value = {
      timeoutSecs: 10,
      agentId: 'test-value',
      branchId: 'test-value',
      description: 'test-value',
      parameters: {
        propertyKind: 'array',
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
    } as never;
    const wire = subAgentInputRequest.jsonOrThrow(value);
    const roundTripped = subAgentInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timeoutSecs', () => {
    const value = {
      executionMode: 'immediate',
      agentId: 'test-value',
      branchId: 'test-value',
      description: 'test-value',
      parameters: {
        propertyKind: 'array',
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
    } as never;
    const wire = subAgentInputRequest.jsonOrThrow(value);
    const roundTripped = subAgentInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      executionMode: 'immediate',
      timeoutSecs: 10,
      agentId: 'test-value',
      description: 'test-value',
      parameters: {
        propertyKind: 'array',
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
    } as never;
    const wire = subAgentInputRequest.jsonOrThrow(value);
    const roundTripped = subAgentInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parameters', () => {
    const value = {
      executionMode: 'immediate',
      timeoutSecs: 10,
      agentId: 'test-value',
      branchId: 'test-value',
      description: 'test-value',
    } as never;
    const wire = subAgentInputRequest.jsonOrThrow(value);
    const roundTripped = subAgentInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      executionMode: 'immediate',
      timeoutSecs: 10,
      agentId: 42,
      branchId: 'test-value',
      description: 'test-value',
      parameters: {
        propertyKind: 'array',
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
    } as unknown;
    expect(() => subAgentInputRequest.jsonOrThrow(value)).toThrow();
  });
});
