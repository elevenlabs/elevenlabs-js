import { describe, it, expect } from '@jest/globals';
import {
  templateRunCreateRequest,
  templateRunCreateRequestRequest,
  templateRunCreateRequestResponse,
} from '../../../../../../../../../../src/api/resources/flows/resources/templates/resources/runs/types/TemplateRunCreateRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateRunCreateRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      inputs: { key: 'test-value' },
      versionId: 'test-value',
      webhook: { type: 'all' },
    } as never;
    const wire = templateRunCreateRequestRequest.jsonOrThrow(value);
    const roundTripped = templateRunCreateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit versionId', () => {
    const value = { inputs: { key: 'test-value' }, webhook: { type: 'all' } } as never;
    const wire = templateRunCreateRequestRequest.jsonOrThrow(value);
    const roundTripped = templateRunCreateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = { inputs: { key: 'test-value' }, versionId: 'test-value' } as never;
    const wire = templateRunCreateRequestRequest.jsonOrThrow(value);
    const roundTripped = templateRunCreateRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
