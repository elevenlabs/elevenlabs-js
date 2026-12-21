import { describe, it, expect } from '@jest/globals';
import {
  whatsAppMessageConfig,
  whatsAppMessageConfigRequest,
  whatsAppMessageConfigResponse,
} from '../../../../src/api/types/WhatsAppMessageConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppMessageConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      template: {
        name: 'test-value',
        language: 'test-value',
        parameterFormat: 'POSITIONAL',
        components: [{ type: 'test-value', format: 'test-value', text: 'test-value' }],
        category: 'test-value',
      },
    } as never;
    const wire = whatsAppMessageConfigRequest.jsonOrThrow(value);
    const roundTripped = whatsAppMessageConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
