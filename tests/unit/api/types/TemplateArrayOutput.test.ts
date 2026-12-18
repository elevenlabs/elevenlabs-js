import { describe, it, expect } from '@jest/globals';
import {
  templateArrayOutput,
  templateArrayOutputRequest,
  templateArrayOutputResponse,
} from '../../../../src/api/types/TemplateArrayOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateArrayOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      content: [
        {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = templateArrayOutputRequest.jsonOrThrow(value);
    const roundTripped = templateArrayOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit failureReason', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      errorMessage: 'test-value',
      content: [
        {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = templateArrayOutputRequest.jsonOrThrow(value);
    const roundTripped = templateArrayOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorMessage', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      content: [
        {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = templateArrayOutputRequest.jsonOrThrow(value);
    const roundTripped = templateArrayOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit content', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = templateArrayOutputRequest.jsonOrThrow(value);
    const roundTripped = templateArrayOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      content: [
        {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      ],
      hasMore: true,
    } as never;
    const wire = templateArrayOutputRequest.jsonOrThrow(value);
    const roundTripped = templateArrayOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      content: [
        {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = templateArrayOutputRequest.jsonOrThrow(value);
    const roundTripped = templateArrayOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      content: [
        {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as unknown;
    expect(() => templateArrayOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
