import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { ServicesClient } from '../../../../../../../../src/api/resources/reception/resources/services/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ServicesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify([
            {
              pricing_mode: 'fixed',
              intake_questions: [
                {
                  id: 'test-value',
                  label: 'test-value',
                  kind: 'text',
                  options: ['test-value'],
                  required: true,
                  is_active: true,
                },
              ],
              groups: [{ label: 'test-value', rank: 0 }],
              ungrouped_rank: 0,
              name: 'test-value',
              description: 'test-value',
              variants: [{ id: 'test-value', duration_minutes: 43200, price: 0, is_active: true }],
              kind: 'classic',
              buffer_minutes: 0,
              service_location: 'business',
              add_ons: [
                {
                  id: 'test-value',
                  name: 'test-value',
                  description: 'test-value',
                  add_duration_minutes: 0,
                  add_price: 0,
                },
              ],
              max_participants: 2,
              capacity: 1,
              is_active: true,
              any_staff_member: true,
              staff_ids: ['test-value'],
              asset_ids: ['test-value'],
              advance_booking_minutes: 0,
              location_ids: ['test-value'],
              display_on_booking_page: true,
              travel_minutes: 0,
              travel_before: true,
              travel_after: true,
              promotions: [
                {
                  id: 'test-value',
                  name: 'test-value',
                  target: 'service',
                  variant_id: 'test-value',
                  add_on_id: 'test-value',
                  promotional_price: 0,
                  days_of_week: [0],
                  start_date: 'test-value',
                  end_date: 'test-value',
                  is_active: true,
                },
              ],
              id: 'test-value',
              created_at_unix: 1,
              updated_at_unix: 1,
              duration_minutes: 1,
              price: 1,
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      xiWorkspaceId: 'test-value',
      staffId: 'test-value',
      assetId: 'test-value',
      isActive: true,
      kind: 'classic',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('staff_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('asset_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('is_active')).toBe('true');
    expect(parsedUrl.searchParams.get('kind')).toBe('classic');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual([
      {
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            kind: 'text',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 0,
        name: 'test-value',
        description: 'test-value',
        variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
        kind: 'classic',
        bufferMinutes: 0,
        serviceLocation: 'business',
        addOns: [
          {
            id: 'test-value',
            name: 'test-value',
            description: 'test-value',
            addDurationMinutes: 0,
            addPrice: 0,
          },
        ],
        maxParticipants: 2,
        capacity: 1,
        isActive: true,
        anyStaffMember: true,
        staffIds: ['test-value'],
        assetIds: ['test-value'],
        advanceBookingMinutes: 0,
        locationIds: ['test-value'],
        displayOnBookingPage: true,
        travelMinutes: 0,
        travelBefore: true,
        travelAfter: true,
        promotions: [
          {
            id: 'test-value',
            name: 'test-value',
            target: 'service',
            variantId: 'test-value',
            addOnId: 'test-value',
            promotionalPrice: 0,
            daysOfWeek: [0],
            startDate: 'test-value',
            endDate: 'test-value',
            isActive: true,
          },
        ],
        id: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        durationMinutes: 1,
        price: 1,
      },
    ]);
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        xiWorkspaceId: 'test-value',
        staffId: 'test-value',
        assetId: 'test-value',
        isActive: true,
        kind: 'classic',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        xiWorkspaceId: 'test-value',
        staffId: 'test-value',
        assetId: 'test-value',
        isActive: true,
        kind: 'classic',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            pricing_mode: 'fixed',
            intake_questions: [
              {
                id: 'test-value',
                label: 'test-value',
                kind: 'text',
                options: ['test-value'],
                required: true,
                is_active: true,
              },
            ],
            groups: [{ label: 'test-value', rank: 0 }],
            ungrouped_rank: 0,
            name: 'test-value',
            description: 'test-value',
            variants: [{ id: 'test-value', duration_minutes: 43200, price: 0, is_active: true }],
            kind: 'classic',
            buffer_minutes: 0,
            service_location: 'business',
            add_ons: [
              {
                id: 'test-value',
                name: 'test-value',
                description: 'test-value',
                add_duration_minutes: 0,
                add_price: 0,
              },
            ],
            max_participants: 2,
            capacity: 1,
            is_active: true,
            any_staff_member: true,
            staff_ids: ['test-value'],
            asset_ids: ['test-value'],
            advance_booking_minutes: 0,
            location_ids: ['test-value'],
            display_on_booking_page: true,
            travel_minutes: 0,
            travel_before: true,
            travel_after: true,
            promotions: [
              {
                id: 'test-value',
                name: 'test-value',
                target: 'service',
                variant_id: 'test-value',
                add_on_id: 'test-value',
                promotional_price: 0,
                days_of_week: [0],
                start_date: 'test-value',
                end_date: 'test-value',
                is_active: true,
              },
            ],
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
            duration_minutes: 1,
            price: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      ...{
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            kind: 'text',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 0,
        name: 'test-value',
        description: 'test-value',
        variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
        kind: 'classic',
        bufferMinutes: 0,
        serviceLocation: 'business',
        addOns: [
          {
            id: 'test-value',
            name: 'test-value',
            description: 'test-value',
            addDurationMinutes: 0,
            addPrice: 0,
          },
        ],
        maxParticipants: 2,
        capacity: 1,
        isActive: true,
        anyStaffMember: true,
        staffIds: ['test-value'],
        assetIds: ['test-value'],
        advanceBookingMinutes: 0,
        locationIds: ['test-value'],
        displayOnBookingPage: true,
        travelMinutes: 0,
        travelBefore: true,
        travelAfter: true,
        promotions: [
          {
            id: 'test-value',
            name: 'test-value',
            target: 'service',
            variantId: 'test-value',
            addOnId: 'test-value',
            promotionalPrice: 0,
            daysOfWeek: [0],
            startDate: 'test-value',
            endDate: 'test-value',
            isActive: true,
          },
        ],
      },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      pricing_mode: 'fixed',
      intake_questions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          is_active: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungrouped_rank: 0,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', duration_minutes: 43200, price: 0, is_active: true }],
      kind: 'classic',
      buffer_minutes: 0,
      service_location: 'business',
      add_ons: [
        {
          id: 'test-value',
          name: 'test-value',
          description: 'test-value',
          add_duration_minutes: 0,
          add_price: 0,
        },
      ],
      max_participants: 2,
      capacity: 1,
      is_active: true,
      any_staff_member: true,
      staff_ids: ['test-value'],
      asset_ids: ['test-value'],
      advance_booking_minutes: 0,
      location_ids: ['test-value'],
      display_on_booking_page: true,
      travel_minutes: 0,
      travel_before: true,
      travel_after: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variant_id: 'test-value',
          add_on_id: 'test-value',
          promotional_price: 0,
          days_of_week: [0],
          start_date: 'test-value',
          end_date: 'test-value',
          is_active: true,
        },
      ],
    });
    expect(result).toEqual({
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 0,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 0,
      serviceLocation: 'business',
      addOns: [
        {
          id: 'test-value',
          name: 'test-value',
          description: 'test-value',
          addDurationMinutes: 0,
          addPrice: 0,
        },
      ],
      maxParticipants: 2,
      capacity: 1,
      isActive: true,
      anyStaffMember: true,
      staffIds: ['test-value'],
      assetIds: ['test-value'],
      advanceBookingMinutes: 0,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 0,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 0,
          name: 'test-value',
          description: 'test-value',
          variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
          kind: 'classic',
          bufferMinutes: 0,
          serviceLocation: 'business',
          addOns: [
            {
              id: 'test-value',
              name: 'test-value',
              description: 'test-value',
              addDurationMinutes: 0,
              addPrice: 0,
            },
          ],
          maxParticipants: 2,
          capacity: 1,
          isActive: true,
          anyStaffMember: true,
          staffIds: ['test-value'],
          assetIds: ['test-value'],
          advanceBookingMinutes: 0,
          locationIds: ['test-value'],
          displayOnBookingPage: true,
          travelMinutes: 0,
          travelBefore: true,
          travelAfter: true,
          promotions: [
            {
              id: 'test-value',
              name: 'test-value',
              target: 'service',
              variantId: 'test-value',
              addOnId: 'test-value',
              promotionalPrice: 0,
              daysOfWeek: [0],
              startDate: 'test-value',
              endDate: 'test-value',
              isActive: true,
            },
          ],
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 0,
          name: 'test-value',
          description: 'test-value',
          variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
          kind: 'classic',
          bufferMinutes: 0,
          serviceLocation: 'business',
          addOns: [
            {
              id: 'test-value',
              name: 'test-value',
              description: 'test-value',
              addDurationMinutes: 0,
              addPrice: 0,
            },
          ],
          maxParticipants: 2,
          capacity: 1,
          isActive: true,
          anyStaffMember: true,
          staffIds: ['test-value'],
          assetIds: ['test-value'],
          advanceBookingMinutes: 0,
          locationIds: ['test-value'],
          displayOnBookingPage: true,
          travelMinutes: 0,
          travelBefore: true,
          travelAfter: true,
          promotions: [
            {
              id: 'test-value',
              name: 'test-value',
              target: 'service',
              variantId: 'test-value',
              addOnId: 'test-value',
              promotionalPrice: 0,
              daysOfWeek: [0],
              startDate: 'test-value',
              endDate: 'test-value',
              isActive: true,
            },
          ],
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            pricing_mode: 'fixed',
            intake_questions: [
              {
                id: 'test-value',
                label: 'test-value',
                kind: 'text',
                options: ['test-value'],
                required: true,
                is_active: true,
              },
            ],
            groups: [{ label: 'test-value', rank: 0 }],
            ungrouped_rank: 0,
            name: 'test-value',
            description: 'test-value',
            variants: [{ id: 'test-value', duration_minutes: 43200, price: 0, is_active: true }],
            kind: 'classic',
            buffer_minutes: 0,
            service_location: 'business',
            add_ons: [
              {
                id: 'test-value',
                name: 'test-value',
                description: 'test-value',
                add_duration_minutes: 0,
                add_price: 0,
              },
            ],
            max_participants: 2,
            capacity: 1,
            is_active: true,
            any_staff_member: true,
            staff_ids: ['test-value'],
            asset_ids: ['test-value'],
            advance_booking_minutes: 0,
            location_ids: ['test-value'],
            display_on_booking_page: true,
            travel_minutes: 0,
            travel_before: true,
            travel_after: true,
            promotions: [
              {
                id: 'test-value',
                name: 'test-value',
                target: 'service',
                variant_id: 'test-value',
                add_on_id: 'test-value',
                promotional_price: 0,
                days_of_week: [0],
                start_date: 'test-value',
                end_date: 'test-value',
                is_active: true,
              },
            ],
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
            duration_minutes: 1,
            price: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({
      pricingMode: 'fixed',
      intakeQuestions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          isActive: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungroupedRank: 0,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
      kind: 'classic',
      bufferMinutes: 0,
      serviceLocation: 'business',
      addOns: [
        {
          id: 'test-value',
          name: 'test-value',
          description: 'test-value',
          addDurationMinutes: 0,
          addPrice: 0,
        },
      ],
      maxParticipants: 2,
      capacity: 1,
      isActive: true,
      anyStaffMember: true,
      staffIds: ['test-value'],
      assetIds: ['test-value'],
      advanceBookingMinutes: 0,
      locationIds: ['test-value'],
      displayOnBookingPage: true,
      travelMinutes: 0,
      travelBefore: true,
      travelAfter: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variantId: 'test-value',
          addOnId: 'test-value',
          promotionalPrice: 0,
          daysOfWeek: [0],
          startDate: 'test-value',
          endDate: 'test-value',
          isActive: true,
        },
      ],
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      durationMinutes: 1,
      price: 1,
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            service: {
              pricing_mode: 'fixed',
              intake_questions: [
                {
                  id: 'test-value',
                  label: 'test-value',
                  options: ['test-value'],
                  required: true,
                  is_active: true,
                },
              ],
              groups: [{ label: 'test-value', rank: 0 }],
              ungrouped_rank: 0,
              name: 'test-value',
              description: 'test-value',
              variants: [{ id: 'test-value', duration_minutes: 43200, price: 0, is_active: true }],
              kind: 'classic',
              buffer_minutes: 0,
              service_location: 'business',
              add_ons: [
                {
                  id: 'test-value',
                  name: 'test-value',
                  description: 'test-value',
                  add_duration_minutes: 0,
                  add_price: 0,
                },
              ],
              max_participants: 2,
              capacity: 1,
              is_active: true,
              any_staff_member: true,
              staff_ids: ['test-value'],
              asset_ids: ['test-value'],
              advance_booking_minutes: 0,
              location_ids: ['test-value'],
              display_on_booking_page: true,
              travel_minutes: 0,
              travel_before: true,
              travel_after: true,
              promotions: [
                {
                  id: 'test-value',
                  name: 'test-value',
                  variant_id: 'test-value',
                  add_on_id: 'test-value',
                  promotional_price: 0,
                  days_of_week: [0],
                  start_date: 'test-value',
                  end_date: 'test-value',
                  is_active: true,
                },
              ],
              id: 'test-value',
              created_at_unix: 1,
              updated_at_unix: 1,
              duration_minutes: 1,
              price: 1,
            },
            has_affected_events: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      ...{
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            kind: 'text',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 1,
        name: 'test-value',
        description: 'test-value',
        variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
        kind: 'classic',
        bufferMinutes: 1,
        serviceLocation: 'business',
        addOns: [
          {
            id: 'test-value',
            name: 'test-value',
            description: 'test-value',
            addDurationMinutes: 0,
            addPrice: 0,
          },
        ],
        maxParticipants: 2,
        capacity: 1,
        isActive: true,
        anyStaffMember: true,
        staffIds: ['test-value'],
        assetIds: ['test-value'],
        advanceBookingMinutes: 1,
        locationIds: ['test-value'],
        displayOnBookingPage: true,
        travelMinutes: 1,
        travelBefore: true,
        travelAfter: true,
        promotions: [
          {
            id: 'test-value',
            name: 'test-value',
            target: 'service',
            variantId: 'test-value',
            addOnId: 'test-value',
            promotionalPrice: 0,
            daysOfWeek: [0],
            startDate: 'test-value',
            endDate: 'test-value',
            isActive: true,
          },
        ],
        durationMinutes: 43200,
        price: 0,
      },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      pricing_mode: 'fixed',
      intake_questions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          is_active: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungrouped_rank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', duration_minutes: 43200, price: 0, is_active: true }],
      kind: 'classic',
      buffer_minutes: 1,
      service_location: 'business',
      add_ons: [
        {
          id: 'test-value',
          name: 'test-value',
          description: 'test-value',
          add_duration_minutes: 0,
          add_price: 0,
        },
      ],
      max_participants: 2,
      capacity: 1,
      is_active: true,
      any_staff_member: true,
      staff_ids: ['test-value'],
      asset_ids: ['test-value'],
      advance_booking_minutes: 1,
      location_ids: ['test-value'],
      display_on_booking_page: true,
      travel_minutes: 1,
      travel_before: true,
      travel_after: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variant_id: 'test-value',
          add_on_id: 'test-value',
          promotional_price: 0,
          days_of_week: [0],
          start_date: 'test-value',
          end_date: 'test-value',
          is_active: true,
        },
      ],
      duration_minutes: 43200,
      price: 0,
    });
    expect(result).toEqual({
      service: {
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 0,
        name: 'test-value',
        description: 'test-value',
        variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
        kind: 'classic',
        bufferMinutes: 0,
        serviceLocation: 'business',
        addOns: [
          {
            id: 'test-value',
            name: 'test-value',
            description: 'test-value',
            addDurationMinutes: 0,
            addPrice: 0,
          },
        ],
        maxParticipants: 2,
        capacity: 1,
        isActive: true,
        anyStaffMember: true,
        staffIds: ['test-value'],
        assetIds: ['test-value'],
        advanceBookingMinutes: 0,
        locationIds: ['test-value'],
        displayOnBookingPage: true,
        travelMinutes: 0,
        travelBefore: true,
        travelAfter: true,
        promotions: [
          {
            id: 'test-value',
            name: 'test-value',
            variantId: 'test-value',
            addOnId: 'test-value',
            promotionalPrice: 0,
            daysOfWeek: [0],
            startDate: 'test-value',
            endDate: 'test-value',
            isActive: true,
          },
        ],
        id: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        durationMinutes: 1,
        price: 1,
      },
      hasAffectedEvents: true,
    });
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 1,
          name: 'test-value',
          description: 'test-value',
          variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
          kind: 'classic',
          bufferMinutes: 1,
          serviceLocation: 'business',
          addOns: [
            {
              id: 'test-value',
              name: 'test-value',
              description: 'test-value',
              addDurationMinutes: 0,
              addPrice: 0,
            },
          ],
          maxParticipants: 2,
          capacity: 1,
          isActive: true,
          anyStaffMember: true,
          staffIds: ['test-value'],
          assetIds: ['test-value'],
          advanceBookingMinutes: 1,
          locationIds: ['test-value'],
          displayOnBookingPage: true,
          travelMinutes: 1,
          travelBefore: true,
          travelAfter: true,
          promotions: [
            {
              id: 'test-value',
              name: 'test-value',
              target: 'service',
              variantId: 'test-value',
              addOnId: 'test-value',
              promotionalPrice: 0,
              daysOfWeek: [0],
              startDate: 'test-value',
              endDate: 'test-value',
              isActive: true,
            },
          ],
          durationMinutes: 43200,
          price: 0,
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 1,
          name: 'test-value',
          description: 'test-value',
          variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
          kind: 'classic',
          bufferMinutes: 1,
          serviceLocation: 'business',
          addOns: [
            {
              id: 'test-value',
              name: 'test-value',
              description: 'test-value',
              addDurationMinutes: 0,
              addPrice: 0,
            },
          ],
          maxParticipants: 2,
          capacity: 1,
          isActive: true,
          anyStaffMember: true,
          staffIds: ['test-value'],
          assetIds: ['test-value'],
          advanceBookingMinutes: 1,
          locationIds: ['test-value'],
          displayOnBookingPage: true,
          travelMinutes: 1,
          travelBefore: true,
          travelAfter: true,
          promotions: [
            {
              id: 'test-value',
              name: 'test-value',
              target: 'service',
              variantId: 'test-value',
              addOnId: 'test-value',
              promotionalPrice: 0,
              daysOfWeek: [0],
              startDate: 'test-value',
              endDate: 'test-value',
              isActive: true,
            },
          ],
          durationMinutes: 43200,
          price: 0,
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ key: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({ key: 'test-value' });
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.delete('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.delete('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('confirmUpdate sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            service: {
              pricing_mode: 'fixed',
              intake_questions: [
                {
                  id: 'test-value',
                  label: 'test-value',
                  options: ['test-value'],
                  required: true,
                  is_active: true,
                },
              ],
              groups: [{ label: 'test-value', rank: 0 }],
              ungrouped_rank: 0,
              name: 'test-value',
              description: 'test-value',
              variants: [{ id: 'test-value', duration_minutes: 43200, price: 0, is_active: true }],
              kind: 'classic',
              buffer_minutes: 0,
              service_location: 'business',
              add_ons: [
                {
                  id: 'test-value',
                  name: 'test-value',
                  description: 'test-value',
                  add_duration_minutes: 0,
                  add_price: 0,
                },
              ],
              max_participants: 2,
              capacity: 1,
              is_active: true,
              any_staff_member: true,
              staff_ids: ['test-value'],
              asset_ids: ['test-value'],
              advance_booking_minutes: 0,
              location_ids: ['test-value'],
              display_on_booking_page: true,
              travel_minutes: 0,
              travel_before: true,
              travel_after: true,
              promotions: [
                {
                  id: 'test-value',
                  name: 'test-value',
                  variant_id: 'test-value',
                  add_on_id: 'test-value',
                  promotional_price: 0,
                  days_of_week: [0],
                  start_date: 'test-value',
                  end_date: 'test-value',
                  is_active: true,
                },
              ],
              id: 'test-value',
              created_at_unix: 1,
              updated_at_unix: 1,
              duration_minutes: 1,
              price: 1,
            },
            has_affected_events: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.confirmUpdate('test-value', {
      ...{
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            kind: 'text',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 1,
        name: 'test-value',
        description: 'test-value',
        variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
        kind: 'classic',
        bufferMinutes: 1,
        serviceLocation: 'business',
        addOns: [
          {
            id: 'test-value',
            name: 'test-value',
            description: 'test-value',
            addDurationMinutes: 0,
            addPrice: 0,
          },
        ],
        maxParticipants: 2,
        capacity: 1,
        isActive: true,
        anyStaffMember: true,
        staffIds: ['test-value'],
        assetIds: ['test-value'],
        advanceBookingMinutes: 1,
        locationIds: ['test-value'],
        displayOnBookingPage: true,
        travelMinutes: 1,
        travelBefore: true,
        travelAfter: true,
        promotions: [
          {
            id: 'test-value',
            name: 'test-value',
            target: 'service',
            variantId: 'test-value',
            addOnId: 'test-value',
            promotionalPrice: 0,
            daysOfWeek: [0],
            startDate: 'test-value',
            endDate: 'test-value',
            isActive: true,
          },
        ],
        durationMinutes: 43200,
        price: 0,
      },
      xiWorkspaceId: 'test-value',
      reprice: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('reprice')).toBe('true');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      pricing_mode: 'fixed',
      intake_questions: [
        {
          id: 'test-value',
          label: 'test-value',
          kind: 'text',
          options: ['test-value'],
          required: true,
          is_active: true,
        },
      ],
      groups: [{ label: 'test-value', rank: 0 }],
      ungrouped_rank: 1,
      name: 'test-value',
      description: 'test-value',
      variants: [{ id: 'test-value', duration_minutes: 43200, price: 0, is_active: true }],
      kind: 'classic',
      buffer_minutes: 1,
      service_location: 'business',
      add_ons: [
        {
          id: 'test-value',
          name: 'test-value',
          description: 'test-value',
          add_duration_minutes: 0,
          add_price: 0,
        },
      ],
      max_participants: 2,
      capacity: 1,
      is_active: true,
      any_staff_member: true,
      staff_ids: ['test-value'],
      asset_ids: ['test-value'],
      advance_booking_minutes: 1,
      location_ids: ['test-value'],
      display_on_booking_page: true,
      travel_minutes: 1,
      travel_before: true,
      travel_after: true,
      promotions: [
        {
          id: 'test-value',
          name: 'test-value',
          target: 'service',
          variant_id: 'test-value',
          add_on_id: 'test-value',
          promotional_price: 0,
          days_of_week: [0],
          start_date: 'test-value',
          end_date: 'test-value',
          is_active: true,
        },
      ],
      duration_minutes: 43200,
      price: 0,
    });
    expect(result).toEqual({
      service: {
        pricingMode: 'fixed',
        intakeQuestions: [
          {
            id: 'test-value',
            label: 'test-value',
            options: ['test-value'],
            required: true,
            isActive: true,
          },
        ],
        groups: [{ label: 'test-value', rank: 0 }],
        ungroupedRank: 0,
        name: 'test-value',
        description: 'test-value',
        variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
        kind: 'classic',
        bufferMinutes: 0,
        serviceLocation: 'business',
        addOns: [
          {
            id: 'test-value',
            name: 'test-value',
            description: 'test-value',
            addDurationMinutes: 0,
            addPrice: 0,
          },
        ],
        maxParticipants: 2,
        capacity: 1,
        isActive: true,
        anyStaffMember: true,
        staffIds: ['test-value'],
        assetIds: ['test-value'],
        advanceBookingMinutes: 0,
        locationIds: ['test-value'],
        displayOnBookingPage: true,
        travelMinutes: 0,
        travelBefore: true,
        travelAfter: true,
        promotions: [
          {
            id: 'test-value',
            name: 'test-value',
            variantId: 'test-value',
            addOnId: 'test-value',
            promotionalPrice: 0,
            daysOfWeek: [0],
            startDate: 'test-value',
            endDate: 'test-value',
            isActive: true,
          },
        ],
        id: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        durationMinutes: 1,
        price: 1,
      },
      hasAffectedEvents: true,
    });
  });

  it('confirmUpdate decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.confirmUpdate('test-value', {
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 1,
          name: 'test-value',
          description: 'test-value',
          variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
          kind: 'classic',
          bufferMinutes: 1,
          serviceLocation: 'business',
          addOns: [
            {
              id: 'test-value',
              name: 'test-value',
              description: 'test-value',
              addDurationMinutes: 0,
              addPrice: 0,
            },
          ],
          maxParticipants: 2,
          capacity: 1,
          isActive: true,
          anyStaffMember: true,
          staffIds: ['test-value'],
          assetIds: ['test-value'],
          advanceBookingMinutes: 1,
          locationIds: ['test-value'],
          displayOnBookingPage: true,
          travelMinutes: 1,
          travelBefore: true,
          travelAfter: true,
          promotions: [
            {
              id: 'test-value',
              name: 'test-value',
              target: 'service',
              variantId: 'test-value',
              addOnId: 'test-value',
              promotionalPrice: 0,
              daysOfWeek: [0],
              startDate: 'test-value',
              endDate: 'test-value',
              isActive: true,
            },
          ],
          durationMinutes: 43200,
          price: 0,
        },
        xiWorkspaceId: 'test-value',
        reprice: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.confirmUpdate('test-value', {
        ...{
          pricingMode: 'fixed',
          intakeQuestions: [
            {
              id: 'test-value',
              label: 'test-value',
              kind: 'text',
              options: ['test-value'],
              required: true,
              isActive: true,
            },
          ],
          groups: [{ label: 'test-value', rank: 0 }],
          ungroupedRank: 1,
          name: 'test-value',
          description: 'test-value',
          variants: [{ id: 'test-value', durationMinutes: 43200, price: 0, isActive: true }],
          kind: 'classic',
          bufferMinutes: 1,
          serviceLocation: 'business',
          addOns: [
            {
              id: 'test-value',
              name: 'test-value',
              description: 'test-value',
              addDurationMinutes: 0,
              addPrice: 0,
            },
          ],
          maxParticipants: 2,
          capacity: 1,
          isActive: true,
          anyStaffMember: true,
          staffIds: ['test-value'],
          assetIds: ['test-value'],
          advanceBookingMinutes: 1,
          locationIds: ['test-value'],
          displayOnBookingPage: true,
          travelMinutes: 1,
          travelBefore: true,
          travelAfter: true,
          promotions: [
            {
              id: 'test-value',
              name: 'test-value',
              target: 'service',
              variantId: 'test-value',
              addOnId: 'test-value',
              promotionalPrice: 0,
              daysOfWeek: [0],
              startDate: 'test-value',
              endDate: 'test-value',
              isActive: true,
            },
          ],
          durationMinutes: 43200,
          price: 0,
        },
        xiWorkspaceId: 'test-value',
        reprice: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
