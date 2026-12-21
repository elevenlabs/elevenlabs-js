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
import { VoicesClient } from '../../../../../../src/api/resources/voices/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('VoicesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            voice_id: 'test-value',
            name: 'test-value',
            samples: [
              {
                sample_id: 'test-value',
                file_name: 'test-value',
                mime_type: 'test-value',
                size_bytes: 1,
                hash: 'test-value',
                duration_secs: 1,
                remove_background_noise: true,
                has_isolated_audio: true,
                has_isolated_audio_preview: true,
                speaker_separation: {
                  voice_id: 'test-value',
                  sample_id: 'test-value',
                  status: 'not_started',
                  selected_speaker_ids: ['test-value'],
                },
                trim_start: 1,
                trim_end: 1,
              },
            ],
            category: 'generated',
            fine_tuning: {
              is_allowed_to_fine_tune: true,
              state: { key: 'not_started' },
              verification_failures: ['test-value'],
              verification_attempts_count: 1,
              manual_verification_requested: true,
              language: 'test-value',
              progress: { key: 1 },
              message: { key: 'test-value' },
              dataset_duration_seconds: 1,
              verification_attempts: [
                {
                  text: 'test-value',
                  date_unix: 1,
                  accepted: true,
                  similarity: 1,
                  levenshtein_distance: 1,
                },
              ],
              slice_ids: ['test-value'],
              manual_verification: {
                extra_text: 'test-value',
                request_time_unix: 1,
                files: [
                  {
                    file_id: 'test-value',
                    file_name: 'test-value',
                    mime_type: 'test-value',
                    size_bytes: 1,
                    upload_date_unix: 1,
                  },
                ],
              },
              max_verification_attempts: 1,
              next_max_verification_attempts_reset_unix_ms: 1,
              finetuning_state: {},
            },
            labels: { key: 'test-value' },
            description: 'test-value',
            preview_url: 'test-value',
            available_for_tiers: ['test-value'],
            settings: {
              stability: 0,
              use_speaker_boost: true,
              similarity_boost: 0,
              style: 1,
              speed: 1,
              clone_strength: 0,
            },
            sharing: {
              status: 'enabled',
              history_item_sample_id: 'test-value',
              date_unix: 1,
              whitelisted_emails: ['test-value'],
              public_owner_id: 'test-value',
              original_voice_id: 'test-value',
              financial_rewards_enabled: true,
              free_users_allowed: true,
              live_moderation_enabled: true,
              rate: 1,
              fiat_rate: 1,
              notice_period: 1,
              disable_at_unix: 1,
              voice_mixing_allowed: true,
              featured: true,
              category: 'generated',
              reader_app_enabled: true,
              image_url: 'test-value',
              ban_reason: 'test-value',
              liked_by_count: 1,
              cloned_by_count: 1,
              name: 'test-value',
              description: 'test-value',
              labels: { key: 'test-value' },
              review_status: 'not_requested',
              review_message: 'test-value',
              enabled_in_library: true,
              instagram_username: 'test-value',
              twitter_username: 'test-value',
              youtube_username: 'test-value',
              tiktok_username: 'test-value',
              moderation_check: {
                date_checked_unix: 1,
                name_value: 'test-value',
                name_check: true,
                description_value: 'test-value',
                description_check: true,
                sample_ids: ['test-value'],
                sample_checks: [1],
                captcha_ids: ['test-value'],
                captcha_checks: [1],
              },
              reader_restricted_on: [{ resource_type: 'read', resource_id: 'test-value' }],
            },
            high_quality_base_model_ids: ['test-value'],
            verified_languages: [
              {
                language: 'test-value',
                model_id: 'test-value',
                accent: 'test-value',
                locale: 'test-value',
                preview_url: 'test-value',
              },
            ],
            collection_ids: ['test-value'],
            safety_control: 'NONE',
            voice_verification: {
              requires_verification: true,
              is_verified: true,
              verification_failures: ['test-value'],
              verification_attempts_count: 1,
              language: 'test-value',
              verification_attempts: [
                {
                  text: 'test-value',
                  date_unix: 1,
                  accepted: true,
                  similarity: 1,
                  levenshtein_distance: 1,
                },
              ],
            },
            permission_on_resource: 'test-value',
            is_owner: true,
            is_legacy: true,
            is_mixed: true,
            favorited_at_unix: 1,
            created_at_unix: 1,
            is_bookmarked: true,
            recording_quality: 'studio',
            labelling_status: 'in_review',
            recording_quality_reason: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { withSettings: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('with_settings')).toBe('true');
    expect(result).toEqual({
      voiceId: 'test-value',
      name: 'test-value',
      samples: [
        {
          sampleId: 'test-value',
          fileName: 'test-value',
          mimeType: 'test-value',
          sizeBytes: 1,
          hash: 'test-value',
          durationSecs: 1,
          removeBackgroundNoise: true,
          hasIsolatedAudio: true,
          hasIsolatedAudioPreview: true,
          speakerSeparation: {
            voiceId: 'test-value',
            sampleId: 'test-value',
            status: 'not_started',
            selectedSpeakerIds: ['test-value'],
          },
          trimStart: 1,
          trimEnd: 1,
        },
      ],
      category: 'generated',
      fineTuning: {
        isAllowedToFineTune: true,
        state: { key: 'not_started' },
        verificationFailures: ['test-value'],
        verificationAttemptsCount: 1,
        manualVerificationRequested: true,
        language: 'test-value',
        progress: { key: 1 },
        message: { key: 'test-value' },
        datasetDurationSeconds: 1,
        verificationAttempts: [
          {
            text: 'test-value',
            dateUnix: 1,
            accepted: true,
            similarity: 1,
            levenshteinDistance: 1,
          },
        ],
        sliceIds: ['test-value'],
        manualVerification: {
          extraText: 'test-value',
          requestTimeUnix: 1,
          files: [
            {
              fileId: 'test-value',
              fileName: 'test-value',
              mimeType: 'test-value',
              sizeBytes: 1,
              uploadDateUnix: 1,
            },
          ],
        },
        maxVerificationAttempts: 1,
        nextMaxVerificationAttemptsResetUnixMs: 1,
        finetuningState: {},
      },
      labels: { key: 'test-value' },
      description: 'test-value',
      previewUrl: 'test-value',
      availableForTiers: ['test-value'],
      settings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      sharing: {
        status: 'enabled',
        historyItemSampleId: 'test-value',
        dateUnix: 1,
        whitelistedEmails: ['test-value'],
        publicOwnerId: 'test-value',
        originalVoiceId: 'test-value',
        financialRewardsEnabled: true,
        freeUsersAllowed: true,
        liveModerationEnabled: true,
        rate: 1,
        fiatRate: 1,
        noticePeriod: 1,
        disableAtUnix: 1,
        voiceMixingAllowed: true,
        featured: true,
        category: 'generated',
        readerAppEnabled: true,
        imageUrl: 'test-value',
        banReason: 'test-value',
        likedByCount: 1,
        clonedByCount: 1,
        name: 'test-value',
        description: 'test-value',
        labels: { key: 'test-value' },
        reviewStatus: 'not_requested',
        reviewMessage: 'test-value',
        enabledInLibrary: true,
        instagramUsername: 'test-value',
        twitterUsername: 'test-value',
        youtubeUsername: 'test-value',
        tiktokUsername: 'test-value',
        moderationCheck: {
          dateCheckedUnix: 1,
          nameValue: 'test-value',
          nameCheck: true,
          descriptionValue: 'test-value',
          descriptionCheck: true,
          sampleIds: ['test-value'],
          sampleChecks: [1],
          captchaIds: ['test-value'],
          captchaChecks: [1],
        },
        readerRestrictedOn: [{ resourceType: 'read', resourceId: 'test-value' }],
      },
      highQualityBaseModelIds: ['test-value'],
      verifiedLanguages: [
        {
          language: 'test-value',
          modelId: 'test-value',
          accent: 'test-value',
          locale: 'test-value',
          previewUrl: 'test-value',
        },
      ],
      collectionIds: ['test-value'],
      safetyControl: 'NONE',
      voiceVerification: {
        requiresVerification: true,
        isVerified: true,
        verificationFailures: ['test-value'],
        verificationAttemptsCount: 1,
        language: 'test-value',
        verificationAttempts: [
          {
            text: 'test-value',
            dateUnix: 1,
            accepted: true,
            similarity: 1,
            levenshteinDistance: 1,
          },
        ],
      },
      permissionOnResource: 'test-value',
      isOwner: true,
      isLegacy: true,
      isMixed: true,
      favoritedAtUnix: 1,
      createdAtUnix: 1,
      isBookmarked: true,
      recordingQuality: 'studio',
      labellingStatus: 'in_review',
      recordingQualityReason: 'test-value',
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

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { withSettings: true })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { withSettings: true })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ status: 'test-value' });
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

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
      labels: { key: 'test-value' },
      moderateMetadata: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('name')).toBe(String('test-value'));
    expect(formData.getAll('files')).toHaveLength(1);
    expect(formData.getAll('files')[0]).toBeInstanceOf(Blob);
    expect(formData.get('remove_background_noise')).toBe(String(true));
    expect(formData.get('description')).toBe(String('test-value'));
    expect(formData.get('moderate_metadata')).toBe(String(true));
    expect(result).toEqual({ status: 'test-value' });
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

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        name: 'test-value',
        files: [new ArrayBuffer(0)],
        removeBackgroundNoise: true,
        description: 'test-value',
        labels: { key: 'test-value' },
        moderateMetadata: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        name: 'test-value',
        files: [new ArrayBuffer(0)],
        removeBackgroundNoise: true,
        description: 'test-value',
        labels: { key: 'test-value' },
        moderateMetadata: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('search sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            voices: [
              {
                voice_id: 'test-value',
                name: 'test-value',
                samples: [
                  {
                    sample_id: 'test-value',
                    file_name: 'test-value',
                    mime_type: 'test-value',
                    size_bytes: 1,
                    hash: 'test-value',
                    duration_secs: 1,
                    remove_background_noise: true,
                    has_isolated_audio: true,
                    has_isolated_audio_preview: true,
                    trim_start: 1,
                    trim_end: 1,
                  },
                ],
                category: 'generated',
                fine_tuning: {
                  is_allowed_to_fine_tune: true,
                  verification_failures: ['test-value'],
                  verification_attempts_count: 1,
                  manual_verification_requested: true,
                  language: 'test-value',
                  progress: { key: 1 },
                  message: { key: 'test-value' },
                  dataset_duration_seconds: 1,
                  slice_ids: ['test-value'],
                  max_verification_attempts: 1,
                  next_max_verification_attempts_reset_unix_ms: 1,
                  finetuning_state: {},
                },
                labels: { key: 'test-value' },
                description: 'test-value',
                preview_url: 'test-value',
                available_for_tiers: ['test-value'],
                settings: {
                  stability: 0,
                  use_speaker_boost: true,
                  similarity_boost: 0,
                  style: 1,
                  speed: 1,
                  clone_strength: 0,
                },
                sharing: {
                  history_item_sample_id: 'test-value',
                  date_unix: 1,
                  whitelisted_emails: ['test-value'],
                  public_owner_id: 'test-value',
                  original_voice_id: 'test-value',
                  financial_rewards_enabled: true,
                  free_users_allowed: true,
                  live_moderation_enabled: true,
                  rate: 1,
                  fiat_rate: 1,
                  notice_period: 1,
                  disable_at_unix: 1,
                  voice_mixing_allowed: true,
                  featured: true,
                  reader_app_enabled: true,
                  image_url: 'test-value',
                  ban_reason: 'test-value',
                  liked_by_count: 1,
                  cloned_by_count: 1,
                  name: 'test-value',
                  description: 'test-value',
                  labels: { key: 'test-value' },
                  review_message: 'test-value',
                  enabled_in_library: true,
                  instagram_username: 'test-value',
                  twitter_username: 'test-value',
                  youtube_username: 'test-value',
                  tiktok_username: 'test-value',
                },
                high_quality_base_model_ids: ['test-value'],
                verified_languages: [
                  {
                    language: 'test-value',
                    model_id: 'test-value',
                    accent: 'test-value',
                    locale: 'test-value',
                    preview_url: 'test-value',
                  },
                ],
                collection_ids: ['test-value'],
                safety_control: 'NONE',
                voice_verification: {
                  requires_verification: true,
                  is_verified: true,
                  verification_failures: ['test-value'],
                  verification_attempts_count: 1,
                  language: 'test-value',
                },
                permission_on_resource: 'test-value',
                is_owner: true,
                is_legacy: true,
                is_mixed: true,
                favorited_at_unix: 1,
                created_at_unix: 1,
                is_bookmarked: true,
                recording_quality: 'studio',
                labelling_status: 'in_review',
                recording_quality_reason: 'test-value',
              },
            ],
            has_more: true,
            total_count: 1,
            next_page_token: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.search({
      nextPageToken: 'test-value',
      pageSize: 1,
      search: 'test-value',
      sort: 'test-value',
      sortDirection: 'test-value',
      voiceType: 'test-value',
      category: 'test-value',
      fineTuningState: 'test-value',
      collectionId: 'test-value',
      gender: 'test-value',
      age: 'test-value',
      language: [],
      accent: 'test-value',
      useCases: [],
      minNoticePeriodDays: 1,
      includeCustomRates: true,
      includeLiveModerated: true,
      highQuality: true,
      includeTotalCount: true,
      voiceIds: [],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('next_page_token')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('sort')).toBe('test-value');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('test-value');
    expect(parsedUrl.searchParams.get('voice_type')).toBe('test-value');
    expect(parsedUrl.searchParams.get('category')).toBe('test-value');
    expect(parsedUrl.searchParams.get('fine_tuning_state')).toBe('test-value');
    expect(parsedUrl.searchParams.get('collection_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('gender')).toBe('test-value');
    expect(parsedUrl.searchParams.get('age')).toBe('test-value');
    // 'language' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('language')).toBe(false);
    expect(parsedUrl.searchParams.get('accent')).toBe('test-value');
    // 'use_cases' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('use_cases')).toBe(false);
    expect(parsedUrl.searchParams.get('min_notice_period_days')).toBe('1');
    expect(parsedUrl.searchParams.get('include_custom_rates')).toBe('true');
    expect(parsedUrl.searchParams.get('include_live_moderated')).toBe('true');
    expect(parsedUrl.searchParams.get('high_quality')).toBe('true');
    expect(parsedUrl.searchParams.get('include_total_count')).toBe('true');
    // 'voice_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('voice_ids')).toBe(false);
    expect(result).toEqual({
      voices: [
        {
          voiceId: 'test-value',
          name: 'test-value',
          samples: [
            {
              sampleId: 'test-value',
              fileName: 'test-value',
              mimeType: 'test-value',
              sizeBytes: 1,
              hash: 'test-value',
              durationSecs: 1,
              removeBackgroundNoise: true,
              hasIsolatedAudio: true,
              hasIsolatedAudioPreview: true,
              trimStart: 1,
              trimEnd: 1,
            },
          ],
          category: 'generated',
          fineTuning: {
            isAllowedToFineTune: true,
            verificationFailures: ['test-value'],
            verificationAttemptsCount: 1,
            manualVerificationRequested: true,
            language: 'test-value',
            progress: { key: 1 },
            message: { key: 'test-value' },
            datasetDurationSeconds: 1,
            sliceIds: ['test-value'],
            maxVerificationAttempts: 1,
            nextMaxVerificationAttemptsResetUnixMs: 1,
            finetuningState: {},
          },
          labels: { key: 'test-value' },
          description: 'test-value',
          previewUrl: 'test-value',
          availableForTiers: ['test-value'],
          settings: {
            stability: 0,
            useSpeakerBoost: true,
            similarityBoost: 0,
            style: 1,
            speed: 1,
            cloneStrength: 0,
          },
          sharing: {
            historyItemSampleId: 'test-value',
            dateUnix: 1,
            whitelistedEmails: ['test-value'],
            publicOwnerId: 'test-value',
            originalVoiceId: 'test-value',
            financialRewardsEnabled: true,
            freeUsersAllowed: true,
            liveModerationEnabled: true,
            rate: 1,
            fiatRate: 1,
            noticePeriod: 1,
            disableAtUnix: 1,
            voiceMixingAllowed: true,
            featured: true,
            readerAppEnabled: true,
            imageUrl: 'test-value',
            banReason: 'test-value',
            likedByCount: 1,
            clonedByCount: 1,
            name: 'test-value',
            description: 'test-value',
            labels: { key: 'test-value' },
            reviewMessage: 'test-value',
            enabledInLibrary: true,
            instagramUsername: 'test-value',
            twitterUsername: 'test-value',
            youtubeUsername: 'test-value',
            tiktokUsername: 'test-value',
          },
          highQualityBaseModelIds: ['test-value'],
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          collectionIds: ['test-value'],
          safetyControl: 'NONE',
          voiceVerification: {
            requiresVerification: true,
            isVerified: true,
            verificationFailures: ['test-value'],
            verificationAttemptsCount: 1,
            language: 'test-value',
          },
          permissionOnResource: 'test-value',
          isOwner: true,
          isLegacy: true,
          isMixed: true,
          favoritedAtUnix: 1,
          createdAtUnix: 1,
          isBookmarked: true,
          recordingQuality: 'studio',
          labellingStatus: 'in_review',
          recordingQualityReason: 'test-value',
        },
      ],
      hasMore: true,
      totalCount: 1,
      nextPageToken: 'test-value',
    });
  });

  it('search decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.search({
        nextPageToken: 'test-value',
        pageSize: 1,
        search: 'test-value',
        sort: 'test-value',
        sortDirection: 'test-value',
        voiceType: 'test-value',
        category: 'test-value',
        fineTuningState: 'test-value',
        collectionId: 'test-value',
        gender: 'test-value',
        age: 'test-value',
        language: [],
        accent: 'test-value',
        useCases: [],
        minNoticePeriodDays: 1,
        includeCustomRates: true,
        includeLiveModerated: true,
        highQuality: true,
        includeTotalCount: true,
        voiceIds: [],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.search({
        nextPageToken: 'test-value',
        pageSize: 1,
        search: 'test-value',
        sort: 'test-value',
        sortDirection: 'test-value',
        voiceType: 'test-value',
        category: 'test-value',
        fineTuningState: 'test-value',
        collectionId: 'test-value',
        gender: 'test-value',
        age: 'test-value',
        language: [],
        accent: 'test-value',
        useCases: [],
        minNoticePeriodDays: 1,
        includeCustomRates: true,
        includeLiveModerated: true,
        highQuality: true,
        includeTotalCount: true,
        voiceIds: [],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('replicateToIsolatedEnvironment sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ voice_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.replicateToIsolatedEnvironment('test-value', {
      targetWorkspaceId: 'test-value',
      preserveVoiceId: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      target_workspace_id: 'test-value',
      preserve_voice_id: true,
    });
    expect(result).toEqual({ voiceId: 'test-value' });
  });

  it('replicateToIsolatedEnvironment decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.replicateToIsolatedEnvironment('test-value', {
        targetWorkspaceId: 'test-value',
        preserveVoiceId: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.replicateToIsolatedEnvironment('test-value', {
        targetWorkspaceId: 'test-value',
        preserveVoiceId: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('share sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ voice_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.share('test-value', 'test-value', {
      newName: 'test-value',
      bookmarked: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ new_name: 'test-value', bookmarked: true });
    expect(result).toEqual({ voiceId: 'test-value' });
  });

  it('share decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.share('test-value', 'test-value', { newName: 'test-value', bookmarked: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.share('test-value', 'test-value', { newName: 'test-value', bookmarked: true }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('findSimilarVoices sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            voices: [
              {
                public_owner_id: 'test-value',
                voice_id: 'test-value',
                date_unix: 1,
                name: 'test-value',
                accent: 'test-value',
                gender: 'test-value',
                age: 'test-value',
                descriptive: 'test-value',
                use_case: 'test-value',
                category: 'generated',
                language: 'test-value',
                locale: 'test-value',
                description: 'test-value',
                preview_url: 'test-value',
                usage_character_count_1y: 1,
                usage_character_count_7d: 1,
                play_api_usage_character_count_1y: 1,
                cloned_by_count: 1,
                rate: 1,
                fiat_rate: 1,
                free_users_allowed: true,
                live_moderation_enabled: true,
                featured: true,
                verified_languages: [
                  {
                    language: 'test-value',
                    model_id: 'test-value',
                    accent: 'test-value',
                    locale: 'test-value',
                    preview_url: 'test-value',
                  },
                ],
                notice_period: 1,
                instagram_username: 'test-value',
                twitter_username: 'test-value',
                youtube_username: 'test-value',
                tiktok_username: 'test-value',
                image_url: 'test-value',
                is_added_by_user: true,
                is_bookmarked: true,
                add_blocked_reason: 'custom_rates_disabled_by_workspace',
              },
            ],
            has_more: true,
            total_count: 1,
            last_sort_id: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.findSimilarVoices({
      ...{ audioFile: new ArrayBuffer(0), similarityThreshold: 1, topK: 1 },
      category: 'professional',
      gender: 'test-value',
      age: 'test-value',
      useCases: [],
      minNoticePeriodDays: 1,
      includeCustomRates: true,
      includeLiveModerated: true,
      ownerId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.searchParams.get('category')).toBe('professional');
    expect(parsedUrl.searchParams.get('gender')).toBe('test-value');
    expect(parsedUrl.searchParams.get('age')).toBe('test-value');
    // 'use_cases' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('use_cases')).toBe(false);
    expect(parsedUrl.searchParams.get('min_notice_period_days')).toBe('1');
    expect(parsedUrl.searchParams.get('include_custom_rates')).toBe('true');
    expect(parsedUrl.searchParams.get('include_live_moderated')).toBe('true');
    expect(parsedUrl.searchParams.get('owner_id')).toBe('test-value');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('audio_file')).toBeInstanceOf(Blob);
    expect(formData.get('similarity_threshold')).toBe(String(1));
    expect(formData.get('top_k')).toBe(String(1));
    expect(result).toEqual({
      voices: [
        {
          publicOwnerId: 'test-value',
          voiceId: 'test-value',
          dateUnix: 1,
          name: 'test-value',
          accent: 'test-value',
          gender: 'test-value',
          age: 'test-value',
          descriptive: 'test-value',
          useCase: 'test-value',
          category: 'generated',
          language: 'test-value',
          locale: 'test-value',
          description: 'test-value',
          previewUrl: 'test-value',
          usageCharacterCount1Y: 1,
          usageCharacterCount7D: 1,
          playApiUsageCharacterCount1Y: 1,
          clonedByCount: 1,
          rate: 1,
          fiatRate: 1,
          freeUsersAllowed: true,
          liveModerationEnabled: true,
          featured: true,
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          noticePeriod: 1,
          instagramUsername: 'test-value',
          twitterUsername: 'test-value',
          youtubeUsername: 'test-value',
          tiktokUsername: 'test-value',
          imageUrl: 'test-value',
          isAddedByUser: true,
          isBookmarked: true,
          addBlockedReason: 'custom_rates_disabled_by_workspace',
        },
      ],
      hasMore: true,
      totalCount: 1,
      lastSortId: 'test-value',
    });
  });

  it('findSimilarVoices decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.findSimilarVoices({
        ...{ audioFile: new ArrayBuffer(0), similarityThreshold: 1, topK: 1 },
        category: 'professional',
        gender: 'test-value',
        age: 'test-value',
        useCases: [],
        minNoticePeriodDays: 1,
        includeCustomRates: true,
        includeLiveModerated: true,
        ownerId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.findSimilarVoices({
        ...{ audioFile: new ArrayBuffer(0), similarityThreshold: 1, topK: 1 },
        category: 'professional',
        gender: 'test-value',
        age: 'test-value',
        useCases: [],
        minNoticePeriodDays: 1,
        includeCustomRates: true,
        includeLiveModerated: true,
        ownerId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getShared sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            voices: [
              {
                public_owner_id: 'test-value',
                voice_id: 'test-value',
                date_unix: 1,
                name: 'test-value',
                accent: 'test-value',
                gender: 'test-value',
                age: 'test-value',
                descriptive: 'test-value',
                use_case: 'test-value',
                category: 'generated',
                language: 'test-value',
                locale: 'test-value',
                description: 'test-value',
                preview_url: 'test-value',
                usage_character_count_1y: 1,
                usage_character_count_7d: 1,
                play_api_usage_character_count_1y: 1,
                cloned_by_count: 1,
                rate: 1,
                fiat_rate: 1,
                free_users_allowed: true,
                live_moderation_enabled: true,
                featured: true,
                verified_languages: [
                  {
                    language: 'test-value',
                    model_id: 'test-value',
                    accent: 'test-value',
                    locale: 'test-value',
                    preview_url: 'test-value',
                  },
                ],
                notice_period: 1,
                instagram_username: 'test-value',
                twitter_username: 'test-value',
                youtube_username: 'test-value',
                tiktok_username: 'test-value',
                image_url: 'test-value',
                is_added_by_user: true,
                is_bookmarked: true,
                add_blocked_reason: 'custom_rates_disabled_by_workspace',
              },
            ],
            has_more: true,
            total_count: 1,
            last_sort_id: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);
    const result = await service.getShared({
      pageSize: 1,
      category: 'professional',
      gender: 'test-value',
      age: 'test-value',
      accent: 'test-value',
      language: 'test-value',
      locale: 'test-value',
      search: 'test-value',
      useCases: [],
      descriptives: [],
      featured: true,
      minNoticePeriodDays: 1,
      includeCustomRates: true,
      includeLiveModerated: true,
      readerAppEnabled: true,
      ownerId: 'test-value',
      sort: 'created_date',
      page: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('category')).toBe('professional');
    expect(parsedUrl.searchParams.get('gender')).toBe('test-value');
    expect(parsedUrl.searchParams.get('age')).toBe('test-value');
    expect(parsedUrl.searchParams.get('accent')).toBe('test-value');
    expect(parsedUrl.searchParams.get('language')).toBe('test-value');
    expect(parsedUrl.searchParams.get('locale')).toBe('test-value');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    // 'use_cases' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('use_cases')).toBe(false);
    // 'descriptives' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('descriptives')).toBe(false);
    expect(parsedUrl.searchParams.get('featured')).toBe('true');
    expect(parsedUrl.searchParams.get('min_notice_period_days')).toBe('1');
    expect(parsedUrl.searchParams.get('include_custom_rates')).toBe('true');
    expect(parsedUrl.searchParams.get('include_live_moderated')).toBe('true');
    expect(parsedUrl.searchParams.get('reader_app_enabled')).toBe('true');
    expect(parsedUrl.searchParams.get('owner_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('sort')).toBe('created_date');
    expect(parsedUrl.searchParams.get('page')).toBe('1');
    expect(result).toEqual({
      voices: [
        {
          publicOwnerId: 'test-value',
          voiceId: 'test-value',
          dateUnix: 1,
          name: 'test-value',
          accent: 'test-value',
          gender: 'test-value',
          age: 'test-value',
          descriptive: 'test-value',
          useCase: 'test-value',
          category: 'generated',
          language: 'test-value',
          locale: 'test-value',
          description: 'test-value',
          previewUrl: 'test-value',
          usageCharacterCount1Y: 1,
          usageCharacterCount7D: 1,
          playApiUsageCharacterCount1Y: 1,
          clonedByCount: 1,
          rate: 1,
          fiatRate: 1,
          freeUsersAllowed: true,
          liveModerationEnabled: true,
          featured: true,
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          noticePeriod: 1,
          instagramUsername: 'test-value',
          twitterUsername: 'test-value',
          youtubeUsername: 'test-value',
          tiktokUsername: 'test-value',
          imageUrl: 'test-value',
          isAddedByUser: true,
          isBookmarked: true,
          addBlockedReason: 'custom_rates_disabled_by_workspace',
        },
      ],
      hasMore: true,
      totalCount: 1,
      lastSortId: 'test-value',
    });
  });

  it('getShared decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new VoicesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getShared({
        pageSize: 1,
        category: 'professional',
        gender: 'test-value',
        age: 'test-value',
        accent: 'test-value',
        language: 'test-value',
        locale: 'test-value',
        search: 'test-value',
        useCases: [],
        descriptives: [],
        featured: true,
        minNoticePeriodDays: 1,
        includeCustomRates: true,
        includeLiveModerated: true,
        readerAppEnabled: true,
        ownerId: 'test-value',
        sort: 'created_date',
        page: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getShared({
        pageSize: 1,
        category: 'professional',
        gender: 'test-value',
        age: 'test-value',
        accent: 'test-value',
        language: 'test-value',
        locale: 'test-value',
        search: 'test-value',
        useCases: [],
        descriptives: [],
        featured: true,
        minNoticePeriodDays: 1,
        includeCustomRates: true,
        includeLiveModerated: true,
        readerAppEnabled: true,
        ownerId: 'test-value',
        sort: 'created_date',
        page: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
