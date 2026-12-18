import { describe, it, expect } from '@jest/globals';
import {
  templateImageOutput,
  templateImageOutputRequest,
  templateImageOutputResponse,
} from '../../../../src/api/types/TemplateImageOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateImageOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
    } as never;
    const wire = templateImageOutputRequest.jsonOrThrow(value);
    const roundTripped = templateImageOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit failureReason', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      errorMessage: 'test-value',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
    } as never;
    const wire = templateImageOutputRequest.jsonOrThrow(value);
    const roundTripped = templateImageOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorMessage', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
    } as never;
    const wire = templateImageOutputRequest.jsonOrThrow(value);
    const roundTripped = templateImageOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentUrl', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      contentMimeType: 'test-value',
    } as never;
    const wire = templateImageOutputRequest.jsonOrThrow(value);
    const roundTripped = templateImageOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentMimeType', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      contentUrl: 'test-value',
    } as never;
    const wire = templateImageOutputRequest.jsonOrThrow(value);
    const roundTripped = templateImageOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
    } as unknown;
    expect(() => templateImageOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
