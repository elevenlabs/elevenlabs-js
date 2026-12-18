import { describe, it, expect } from '@jest/globals';
import {
  issueSearchMatchResponseModel,
  issueSearchMatchResponseModelRequest,
  issueSearchMatchResponseModelResponse,
} from '../../../../src/api/types/IssueSearchMatchResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('IssueSearchMatchResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      field: 'title',
      snippet: 'test-value',
      highlightStart: 1,
      highlightEnd: 1,
      turnIndex: 1,
    } as never;
    const wire = issueSearchMatchResponseModelRequest.jsonOrThrow(value);
    const roundTripped = issueSearchMatchResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnIndex', () => {
    const value = {
      field: 'title',
      snippet: 'test-value',
      highlightStart: 1,
      highlightEnd: 1,
    } as never;
    const wire = issueSearchMatchResponseModelRequest.jsonOrThrow(value);
    const roundTripped = issueSearchMatchResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string snippet', () => {
    const value = {
      field: 'title',
      snippet: 42,
      highlightStart: 1,
      highlightEnd: 1,
      turnIndex: 1,
    } as unknown;
    expect(() => issueSearchMatchResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
