import { describe, it, expect } from '@jest/globals';
import { tool, toolRequest, toolResponse } from '../../../../src/api/types/Tool';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Tool', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      title: 'test-value',
      description: 'test-value',
      inputSchema: { key: {} },
      execution: { taskSupport: 'forbidden' },
      outputSchema: { key: {} },
      icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'], theme: 'light' }],
      annotations: {
        title: 'test-value',
        readOnlyHint: true,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: true,
      },
      meta: { key: {} },
    } as never;
    const wire = toolRequest.jsonOrThrow(value);
    const roundTripped = toolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      inputSchema: { key: {} },
      execution: { taskSupport: 'forbidden' },
      outputSchema: { key: {} },
      icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'], theme: 'light' }],
      annotations: {
        title: 'test-value',
        readOnlyHint: true,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: true,
      },
      meta: { key: {} },
    } as never;
    const wire = toolRequest.jsonOrThrow(value);
    const roundTripped = toolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      title: 'test-value',
      inputSchema: { key: {} },
      execution: { taskSupport: 'forbidden' },
      outputSchema: { key: {} },
      icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'], theme: 'light' }],
      annotations: {
        title: 'test-value',
        readOnlyHint: true,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: true,
      },
      meta: { key: {} },
    } as never;
    const wire = toolRequest.jsonOrThrow(value);
    const roundTripped = toolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit execution', () => {
    const value = {
      name: 'test-value',
      title: 'test-value',
      description: 'test-value',
      inputSchema: { key: {} },
      outputSchema: { key: {} },
      icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'], theme: 'light' }],
      annotations: {
        title: 'test-value',
        readOnlyHint: true,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: true,
      },
      meta: { key: {} },
    } as never;
    const wire = toolRequest.jsonOrThrow(value);
    const roundTripped = toolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputSchema', () => {
    const value = {
      name: 'test-value',
      title: 'test-value',
      description: 'test-value',
      inputSchema: { key: {} },
      execution: { taskSupport: 'forbidden' },
      icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'], theme: 'light' }],
      annotations: {
        title: 'test-value',
        readOnlyHint: true,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: true,
      },
      meta: { key: {} },
    } as never;
    const wire = toolRequest.jsonOrThrow(value);
    const roundTripped = toolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit icons', () => {
    const value = {
      name: 'test-value',
      title: 'test-value',
      description: 'test-value',
      inputSchema: { key: {} },
      execution: { taskSupport: 'forbidden' },
      outputSchema: { key: {} },
      annotations: {
        title: 'test-value',
        readOnlyHint: true,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: true,
      },
      meta: { key: {} },
    } as never;
    const wire = toolRequest.jsonOrThrow(value);
    const roundTripped = toolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit annotations', () => {
    const value = {
      name: 'test-value',
      title: 'test-value',
      description: 'test-value',
      inputSchema: { key: {} },
      execution: { taskSupport: 'forbidden' },
      outputSchema: { key: {} },
      icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'], theme: 'light' }],
      meta: { key: {} },
    } as never;
    const wire = toolRequest.jsonOrThrow(value);
    const roundTripped = toolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit meta', () => {
    const value = {
      name: 'test-value',
      title: 'test-value',
      description: 'test-value',
      inputSchema: { key: {} },
      execution: { taskSupport: 'forbidden' },
      outputSchema: { key: {} },
      icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'], theme: 'light' }],
      annotations: {
        title: 'test-value',
        readOnlyHint: true,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: true,
      },
    } as never;
    const wire = toolRequest.jsonOrThrow(value);
    const roundTripped = toolResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      title: 'test-value',
      description: 'test-value',
      inputSchema: { key: {} },
      execution: { taskSupport: 'forbidden' },
      outputSchema: { key: {} },
      icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'], theme: 'light' }],
      annotations: {
        title: 'test-value',
        readOnlyHint: true,
        destructiveHint: true,
        idempotentHint: true,
        openWorldHint: true,
      },
      meta: { key: {} },
    } as unknown;
    expect(() => toolRequest.jsonOrThrow(value)).toThrow();
  });
});
