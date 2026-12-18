import { describe, it, expect } from '@jest/globals';
import { urlModel, urlModelRequest, urlModelResponse } from '../../../../src/api/types/UrlModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UrlModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      urlString: 'test-value',
      scheme: 'test-value',
      hostname: 'test-value',
      port: 1,
      path: 'test-value',
      queryString: 'test-value',
    } as never;
    const wire = urlModelRequest.jsonOrThrow(value);
    const roundTripped = urlModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit urlString', () => {
    const value = {
      scheme: 'test-value',
      hostname: 'test-value',
      port: 1,
      path: 'test-value',
      queryString: 'test-value',
    } as never;
    const wire = urlModelRequest.jsonOrThrow(value);
    const roundTripped = urlModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scheme', () => {
    const value = {
      urlString: 'test-value',
      hostname: 'test-value',
      port: 1,
      path: 'test-value',
      queryString: 'test-value',
    } as never;
    const wire = urlModelRequest.jsonOrThrow(value);
    const roundTripped = urlModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hostname', () => {
    const value = {
      urlString: 'test-value',
      scheme: 'test-value',
      port: 1,
      path: 'test-value',
      queryString: 'test-value',
    } as never;
    const wire = urlModelRequest.jsonOrThrow(value);
    const roundTripped = urlModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit port', () => {
    const value = {
      urlString: 'test-value',
      scheme: 'test-value',
      hostname: 'test-value',
      path: 'test-value',
      queryString: 'test-value',
    } as never;
    const wire = urlModelRequest.jsonOrThrow(value);
    const roundTripped = urlModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit path', () => {
    const value = {
      urlString: 'test-value',
      scheme: 'test-value',
      hostname: 'test-value',
      port: 1,
      queryString: 'test-value',
    } as never;
    const wire = urlModelRequest.jsonOrThrow(value);
    const roundTripped = urlModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit queryString', () => {
    const value = {
      urlString: 'test-value',
      scheme: 'test-value',
      hostname: 'test-value',
      port: 1,
      path: 'test-value',
    } as never;
    const wire = urlModelRequest.jsonOrThrow(value);
    const roundTripped = urlModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
