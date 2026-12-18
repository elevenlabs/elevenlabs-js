import { describe, it, expect } from '@jest/globals';
import {
  createCrawlJobResponseModel,
  createCrawlJobResponseModelRequest,
  createCrawlJobResponseModelResponse,
} from '../../../../src/api/types/CreateCrawlJobResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateCrawlJobResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      type: 'discovery',
      rootFolderId: 'test-value',
      status: 'test-value',
      createdAt: 1,
      folderPath: [{ id: 'test-value' }],
    } as never;
    const wire = createCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = createCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit folderPath', () => {
    const value = {
      id: 'test-value',
      type: 'discovery',
      rootFolderId: 'test-value',
      status: 'test-value',
      createdAt: 1,
    } as never;
    const wire = createCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = createCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      type: 'discovery',
      rootFolderId: 'test-value',
      status: 'test-value',
      createdAt: 1,
      folderPath: [{ id: 'test-value' }],
    } as unknown;
    expect(() => createCrawlJobResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
