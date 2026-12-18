import { describe, it, expect } from '@jest/globals';
import {
  httpRequestModel,
  httpRequestModelRequest,
  httpRequestModelResponse,
} from '../../../../src/api/types/HttpRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('HttpRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      httpMethod: 'test-value',
      url: {
        urlString: 'test-value',
        scheme: 'test-value',
        hostname: 'test-value',
        port: 1,
        path: 'test-value',
        queryString: 'test-value',
      },
      userAgent: 'test-value',
      xForwardedFor: ['test-value'],
    } as never;
    const wire = httpRequestModelRequest.jsonOrThrow(value);
    const roundTripped = httpRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userAgent', () => {
    const value = {
      httpMethod: 'test-value',
      url: {
        urlString: 'test-value',
        scheme: 'test-value',
        hostname: 'test-value',
        port: 1,
        path: 'test-value',
        queryString: 'test-value',
      },
      xForwardedFor: ['test-value'],
    } as never;
    const wire = httpRequestModelRequest.jsonOrThrow(value);
    const roundTripped = httpRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit xForwardedFor', () => {
    const value = {
      httpMethod: 'test-value',
      url: {
        urlString: 'test-value',
        scheme: 'test-value',
        hostname: 'test-value',
        port: 1,
        path: 'test-value',
        queryString: 'test-value',
      },
      userAgent: 'test-value',
    } as never;
    const wire = httpRequestModelRequest.jsonOrThrow(value);
    const roundTripped = httpRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string httpMethod', () => {
    const value = {
      httpMethod: 42,
      url: {
        urlString: 'test-value',
        scheme: 'test-value',
        hostname: 'test-value',
        port: 1,
        path: 'test-value',
        queryString: 'test-value',
      },
      userAgent: 'test-value',
      xForwardedFor: ['test-value'],
    } as unknown;
    expect(() => httpRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
