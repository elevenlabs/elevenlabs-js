import { describe, it, expect } from '@jest/globals';
import {
  templateRunResponse,
  templateRunResponseRequest,
  templateRunResponseResponse,
} from '../../../../src/api/types/TemplateRunResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateRunResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      templateId: 'test-value',
      versionId: 'test-value',
      status: 'pending',
      outputs: {
        key: {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      },
    } as never;
    const wire = templateRunResponseRequest.jsonOrThrow(value);
    const roundTripped = templateRunResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      templateId: 'test-value',
      versionId: 'test-value',
      status: 'pending',
      outputs: {
        key: {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      },
    } as unknown;
    expect(() => templateRunResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
