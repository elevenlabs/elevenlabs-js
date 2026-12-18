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
import { TextToVoiceClient } from '../../../../../../src/api/resources/textToVoice/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TextToVoiceClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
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

    const service = new TextToVoiceClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      voiceName: 'test-value',
      voiceDescription: 'test-value',
      generatedVoiceId: 'test-value',
      labels: { key: 'test-value' },
      playedNotSelectedVoiceIds: ['test-value'],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      voice_name: 'test-value',
      voice_description: 'test-value',
      generated_voice_id: 'test-value',
      labels: { key: 'test-value' },
      played_not_selected_voice_ids: ['test-value'],
    });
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

    const service = new TextToVoiceClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        voiceName: 'test-value',
        voiceDescription: 'test-value',
        generatedVoiceId: 'test-value',
        labels: { key: 'test-value' },
        playedNotSelectedVoiceIds: ['test-value'],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        voiceName: 'test-value',
        voiceDescription: 'test-value',
        generatedVoiceId: 'test-value',
        labels: { key: 'test-value' },
        playedNotSelectedVoiceIds: ['test-value'],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('design sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            previews: [
              {
                audio_base_64: 'test-value',
                generated_voice_id: 'test-value',
                media_type: 'test-value',
                duration_secs: 1,
                language: 'test-value',
              },
            ],
            text: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TextToVoiceClient({ baseUrl } as BaseClientOptions);
    const result = await service.design({
      ...{
        voiceDescription: 'test-value',
        modelId: 'eleven_multilingual_ttv_v2',
        text: 'test-value',
        autoGenerateText: true,
        loudness: -1,
        seed: 0,
        guidanceScale: 0,
        streamPreviews: true,
        shouldEnhance: true,
        remixingSessionId: 'test-value',
        remixingSessionIterationId: 'test-value',
        quality: -1,
        referenceAudioBase64: 'test-value',
        promptStrength: 0,
      },
      outputFormat: 'mp3_22050_32',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.searchParams.get('output_format')).toBe('mp3_22050_32');
    expect(JSON.parse(init.body as string)).toEqual({
      voice_description: 'test-value',
      model_id: 'eleven_multilingual_ttv_v2',
      text: 'test-value',
      auto_generate_text: true,
      loudness: -1,
      seed: 0,
      guidance_scale: 0,
      stream_previews: true,
      should_enhance: true,
      remixing_session_id: 'test-value',
      remixing_session_iteration_id: 'test-value',
      quality: -1,
      reference_audio_base64: 'test-value',
      prompt_strength: 0,
    });
    expect(result).toEqual({
      previews: [
        {
          audioBase64: 'test-value',
          generatedVoiceId: 'test-value',
          mediaType: 'test-value',
          durationSecs: 1,
          language: 'test-value',
        },
      ],
      text: 'test-value',
    });
  });

  it('design decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TextToVoiceClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.design({
        ...{
          voiceDescription: 'test-value',
          modelId: 'eleven_multilingual_ttv_v2',
          text: 'test-value',
          autoGenerateText: true,
          loudness: -1,
          seed: 0,
          guidanceScale: 0,
          streamPreviews: true,
          shouldEnhance: true,
          remixingSessionId: 'test-value',
          remixingSessionIterationId: 'test-value',
          quality: -1,
          referenceAudioBase64: 'test-value',
          promptStrength: 0,
        },
        outputFormat: 'mp3_22050_32',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.design({
        ...{
          voiceDescription: 'test-value',
          modelId: 'eleven_multilingual_ttv_v2',
          text: 'test-value',
          autoGenerateText: true,
          loudness: -1,
          seed: 0,
          guidanceScale: 0,
          streamPreviews: true,
          shouldEnhance: true,
          remixingSessionId: 'test-value',
          remixingSessionIterationId: 'test-value',
          quality: -1,
          referenceAudioBase64: 'test-value',
          promptStrength: 0,
        },
        outputFormat: 'mp3_22050_32',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('remix sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            previews: [
              {
                audio_base_64: 'test-value',
                generated_voice_id: 'test-value',
                media_type: 'test-value',
                duration_secs: 1,
                language: 'test-value',
              },
            ],
            text: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TextToVoiceClient({ baseUrl } as BaseClientOptions);
    const result = await service.remix('test-value', {
      ...{
        voiceDescription: 'test-value',
        text: 'test-value',
        autoGenerateText: true,
        loudness: -1,
        seed: 0,
        guidanceScale: 0,
        streamPreviews: true,
        remixingSessionId: 'test-value',
        remixingSessionIterationId: 'test-value',
        promptStrength: 0,
        modelId: 'eleven_ttv_v3',
      },
      outputFormat: 'mp3_22050_32',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('output_format')).toBe('mp3_22050_32');
    expect(JSON.parse(init.body as string)).toEqual({
      voice_description: 'test-value',
      text: 'test-value',
      auto_generate_text: true,
      loudness: -1,
      seed: 0,
      guidance_scale: 0,
      stream_previews: true,
      remixing_session_id: 'test-value',
      remixing_session_iteration_id: 'test-value',
      prompt_strength: 0,
      model_id: 'eleven_ttv_v3',
    });
    expect(result).toEqual({
      previews: [
        {
          audioBase64: 'test-value',
          generatedVoiceId: 'test-value',
          mediaType: 'test-value',
          durationSecs: 1,
          language: 'test-value',
        },
      ],
      text: 'test-value',
    });
  });

  it('remix decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TextToVoiceClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.remix('test-value', {
        ...{
          voiceDescription: 'test-value',
          text: 'test-value',
          autoGenerateText: true,
          loudness: -1,
          seed: 0,
          guidanceScale: 0,
          streamPreviews: true,
          remixingSessionId: 'test-value',
          remixingSessionIterationId: 'test-value',
          promptStrength: 0,
          modelId: 'eleven_ttv_v3',
        },
        outputFormat: 'mp3_22050_32',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.remix('test-value', {
        ...{
          voiceDescription: 'test-value',
          text: 'test-value',
          autoGenerateText: true,
          loudness: -1,
          seed: 0,
          guidanceScale: 0,
          streamPreviews: true,
          remixingSessionId: 'test-value',
          remixingSessionIterationId: 'test-value',
          promptStrength: 0,
          modelId: 'eleven_ttv_v3',
        },
        outputFormat: 'mp3_22050_32',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
