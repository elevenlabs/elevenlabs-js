import { describe, it, expect } from '@jest/globals';
import {
  apiIntegrationWebhookOverrides,
  apiIntegrationWebhookOverridesRequest,
  apiIntegrationWebhookOverridesResponse,
} from '../../../../src/api/types/ApiIntegrationWebhookOverrides';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ApiIntegrationWebhookOverrides', () => {
  it('round-trips fully populated', () => {
    const value = {
      schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseFilterMode: 'all',
      responseFilters: ['test-value'],
      requestHeaders: { key: 'test-value' },
    } as never;
    const wire = apiIntegrationWebhookOverridesRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationWebhookOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit schemaOverrides', () => {
    const value = {
      responseFilterMode: 'all',
      responseFilters: ['test-value'],
      requestHeaders: { key: 'test-value' },
    } as never;
    const wire = apiIntegrationWebhookOverridesRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationWebhookOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseFilterMode', () => {
    const value = {
      schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseFilters: ['test-value'],
      requestHeaders: { key: 'test-value' },
    } as never;
    const wire = apiIntegrationWebhookOverridesRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationWebhookOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseFilters', () => {
    const value = {
      schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseFilterMode: 'all',
      requestHeaders: { key: 'test-value' },
    } as never;
    const wire = apiIntegrationWebhookOverridesRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationWebhookOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestHeaders', () => {
    const value = {
      schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseFilterMode: 'all',
      responseFilters: ['test-value'],
    } as never;
    const wire = apiIntegrationWebhookOverridesRequest.jsonOrThrow(value);
    const roundTripped = apiIntegrationWebhookOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
