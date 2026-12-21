# Reference

## History

<details><summary><code>client.history.<a href="/src/api/resources/history/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetSpeechHistoryResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of your generated audio (e.g. text to speech, speech to speech, Studio, dubbing). Music and SFX generations are not included and cannot currently be retrieved via the API.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.history.list({
  pageSize: 100,
  startAfterHistoryItemId: 'start_after_history_item_id',
  voiceId: 'voice_id',
  modelId: 'model_id',
  dateBeforeUnix: 8,
  dateAfterUnix: 2,
  sortDirection: 'asc',
  search: 'search',
  source: 'TTS',
  sources: ['TTS'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListHistoryRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HistoryClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.history.<a href="/src/api/resources/history/client/Client.ts">get</a>(historyItemId) -> ElevenLabs.SpeechHistoryItemResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a history item.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.history.get('VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**historyItemId:** `string`— ID of the history item to be used. You can use the [Get generated items](/docs/api-reference/history/list) endpoint to retrieve a list of history items.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HistoryClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.history.<a href="/src/api/resources/history/client/Client.ts">delete</a>(historyItemId) -> ElevenLabs.DeleteHistoryItemResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a history item by its ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.history.delete('VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**historyItemId:** `string`— ID of the history item to be used. You can use the [Get generated items](/docs/api-reference/history/list) endpoint to retrieve a list of history items.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HistoryClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.history.<a href="/src/api/resources/history/client/Client.ts">getAudio</a>(historyItemId) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the audio of an history item.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.history.getAudio('VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**historyItemId:** `string`— ID of the history item to be used. You can use the [Get generated items](/docs/api-reference/history/list) endpoint to retrieve a list of history items.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HistoryClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.history.<a href="/src/api/resources/history/client/Client.ts">download</a>({ ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Download one or more history items. If one history item ID is provided, we will return a single audio file. If more than one history item IDs are provided, we will provide the history items packed into a .zip file.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.history.download({
  historyItemIds: ['history_item_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.DownloadHistoryRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HistoryClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## TextToSoundEffects

<details><summary><code>client.textToSoundEffects.<a href="/src/api/resources/textToSoundEffects/client/Client.ts">convert</a>({ ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Turn text into sound effects for your videos, voice-overs or video games using the most advanced sound effects models in the world.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToSoundEffects.convert({
  outputFormat: 'alaw_8000',
  enableLogging: true,
  text: 'Spacious braam suitable for high-impact movie trailer moments',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateSoundEffectRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToSoundEffectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## AudioIsolation

<details><summary><code>client.audioIsolation.<a href="/src/api/resources/audioIsolation/client/Client.ts">convert</a>({ ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes background noise from audio.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioIsolation.convert({
  audio: new ArrayBuffer(0),
  fileFormat: 'pcm_s16le_16',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyAudioIsolationV1AudioIsolationPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioIsolationClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.audioIsolation.<a href="/src/api/resources/audioIsolation/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetAudioIsolationHistoryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of all your audio isolation generations.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioIsolation.list({
  pageSize: 100,
  page: 1,
  search: 'search',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListAudioIsolationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioIsolationClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.audioIsolation.<a href="/src/api/resources/audioIsolation/client/Client.ts">delete</a>(historyItemId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes a specific audio isolation history item and the associated media files.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioIsolation.delete('history_item_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**historyItemId:** `string`— Identifier of the audio isolation history item.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioIsolationClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.audioIsolation.<a href="/src/api/resources/audioIsolation/client/Client.ts">stream</a>({ ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes background noise from audio.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioIsolation.stream({
  audio: new ArrayBuffer(0),
  fileFormat: 'pcm_s16le_16',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyAudioIsolationStreamV1AudioIsolationStreamPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioIsolationClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## AudioEffects

<details><summary><code>client.audioEffects.<a href="/src/api/resources/audioEffects/client/Client.ts">getCatalog</a>() -> ElevenLabs.AudioEffectsCatalogResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the filter presets, reverb environments, and background noises that `audio_effects` can reference in Text to Speech, Text to Dialogue, and agent configurations.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioEffects.getCatalog();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `AudioEffectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Samples

<details><summary><code>client.samples.<a href="/src/api/resources/samples/client/Client.ts">delete</a>(voiceId, sampleId) -> ElevenLabs.DeleteSampleResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes a sample by its ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.samples.delete('21m00Tcm4TlvDq8ikWAM', 'VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— ID of the sample to be used. You can use the [Get voices](/docs/api-reference/voices/get) endpoint list all the available samples for a voice.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SamplesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Voices

<details><summary><code>client.voices.<a href="/src/api/resources/voices/client/Client.ts">get</a>(voiceId, { ...params }) -> ElevenLabs.Voice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns metadata about a specific voice.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.get('21m00Tcm4TlvDq8ikWAM', {
  withSettings: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.GetVoicesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VoicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.<a href="/src/api/resources/voices/client/Client.ts">delete</a>(voiceId) -> ElevenLabs.DeleteVoiceResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes a voice by its ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.delete('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VoicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.<a href="/src/api/resources/voices/client/Client.ts">update</a>(voiceId, { ...params }) -> ElevenLabs.EditVoiceResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Edit a voice created by you.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.update('21m00Tcm4TlvDq8ikWAM', {
  name: 'John Smith',
  removeBackgroundNoise: true,
  description: 'description',
  labels: {
    labels: 'consequat',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyEditVoiceV1VoicesVoiceIdEditPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VoicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.<a href="/src/api/resources/voices/client/Client.ts">search</a>({ ...params }) -> ElevenLabs.GetVoicesV2Response</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets a list of all available voices for a user with search, filtering and pagination.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.search({
  nextPageToken: 'next_page_token',
  pageSize: 10,
  search: 'search',
  sort: 'sort',
  sortDirection: 'sort_direction',
  voiceType: 'voice_type',
  category: 'category',
  fineTuningState: 'fine_tuning_state',
  collectionId: 'collection_id',
  gender: 'gender',
  age: 'age',
  language: ['language'],
  accent: 'accent',
  useCases: ['use_cases'],
  minNoticePeriodDays: 3,
  includeCustomRates: true,
  includeLiveModerated: true,
  highQuality: true,
  includeTotalCount: true,
  voiceIds: ['voice_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.SearchVoicesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VoicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.<a href="/src/api/resources/voices/client/Client.ts">replicateToIsolatedEnvironment</a>(voiceId, { ...params }) -> ElevenLabs.ReplicateVoiceToIsolatedEnvironmentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replicates an Instant Voice Clone or Voice Design voice to a workspace in a different data residency. The target workspace must belong to the same consolidated billing group. The user must have VOICES_WRITE in the source workspace, and be an admin on the source voice. Human users (i.e. not service accounts) must also have VOICES_WRITE in the target workspace. This endpoint is available on the central environment only.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.replicateToIsolatedEnvironment('21m00Tcm4TlvDq8ikWAM', {
  targetWorkspaceId: 'target_workspace_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.ReplicateVoiceToIsolatedEnvironmentRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VoicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.<a href="/src/api/resources/voices/client/Client.ts">share</a>(publicUserId, voiceId, { ...params }) -> ElevenLabs.AddVoiceResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add a shared voice to your collection of Voices

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.share(
  '63e06b7e7cafdc46be4d2e0b3f045940231ae058d508589653d74d1265a574ca',
  '21m00Tcm4TlvDq8ikWAM',
  {
    newName: 'John Smith',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**publicUserId:** `string`— Public user ID used to publicly identify ElevenLabs users.

</dd>
</dl>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VoicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.<a href="/src/api/resources/voices/client/Client.ts">findSimilarVoices</a>({ ...params }) -> ElevenLabs.GetLibraryVoicesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of shared voices similar to the provided audio sample. If neither similarity_threshold nor top_k is provided, we will apply default values.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.findSimilarVoices({
  category: 'professional',
  gender: 'gender',
  age: 'age',
  useCases: ['use_cases'],
  minNoticePeriodDays: 3,
  includeCustomRates: true,
  includeLiveModerated: true,
  ownerId: 'owner_id',
  similarityThreshold: 0.93,
  topK: 123,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyGetSimilarLibraryVoicesV1SimilarVoicesPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VoicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.<a href="/src/api/resources/voices/client/Client.ts">getShared</a>({ ...params }) -> ElevenLabs.GetLibraryVoicesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a list of shared voices.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.getShared({
  pageSize: 30,
  category: 'professional',
  gender: 'gender',
  age: 'age',
  accent: 'accent',
  language: 'language',
  locale: 'locale',
  search: 'search',
  useCases: ['use_cases'],
  descriptives: ['descriptives'],
  featured: true,
  minNoticePeriodDays: 123,
  includeCustomRates: true,
  includeLiveModerated: true,
  readerAppEnabled: true,
  ownerId: 'owner_id',
  sort: 'created_date',
  page: 2,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.GetSharedVoicesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VoicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Pvc

<details><summary><code>client.voices.pvc.<a href="/src/api/resources/voices/resources/pvc/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AddVoiceResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new PVC voice with metadata but no samples

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.create({
  name: 'John Smith',
  language: 'en',
  description: 'description',
  labels: {
    labels: 'labels',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreatePvcVoiceRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PvcClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.pvc.<a href="/src/api/resources/voices/resources/pvc/client/Client.ts">update</a>(voiceId, { ...params }) -> ElevenLabs.AddVoiceResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Edit PVC voice metadata

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.update('21m00Tcm4TlvDq8ikWAM', {
  name: 'John Smith',
  language: 'en',
  description: 'description',
  labels: {
    labels: 'labels',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyEditPvcVoiceV1VoicesPvcVoiceIdPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PvcClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.pvc.<a href="/src/api/resources/voices/resources/pvc/client/Client.ts">train</a>(voiceId, { ...params }) -> ElevenLabs.StartPvcVoiceTrainingResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start PVC training process for a voice.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.train('21m00Tcm4TlvDq8ikWAM', {
  modelId: 'model_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PvcClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Samples

<details><summary><code>client.voices.pvc.samples.<a href="/src/api/resources/voices/resources/pvc/resources/samples/client/Client.ts">create</a>(voiceId, { ...params }) -> ElevenLabs.VoiceSample[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add audio samples to a PVC voice

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.samples.create('21m00Tcm4TlvDq8ikWAM', {
  files: [new ArrayBuffer(0)],
  removeBackgroundNoise: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SamplesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.pvc.samples.<a href="/src/api/resources/voices/resources/pvc/resources/samples/client/Client.ts">update</a>(voiceId, sampleId, { ...params }) -> ElevenLabs.AddVoiceResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a PVC voice sample - apply noise removal, select speaker, change trim times or file name.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.samples.update('21m00Tcm4TlvDq8ikWAM', 'VW7YKqPnjY4h39yTbx2L', {
  removeBackgroundNoise: true,
  trimStartTime: 3,
  trimEndTime: 6,
  fileName: 'file_name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— Sample ID to be used

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SamplesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.pvc.samples.<a href="/src/api/resources/voices/resources/pvc/resources/samples/client/Client.ts">delete</a>(voiceId, sampleId) -> ElevenLabs.DeleteVoiceSampleResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a sample from a PVC voice.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.samples.delete('21m00Tcm4TlvDq8ikWAM', 'VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— Sample ID to be used

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SamplesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Audio

<details><summary><code>client.voices.pvc.samples.audio.<a href="/src/api/resources/voices/resources/pvc/resources/samples/resources/audio/client/Client.ts">get</a>(voiceId, sampleId, { ...params }) -> ElevenLabs.VoiceSamplePreviewResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the first 30 seconds of voice sample audio with or without noise removal.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.samples.audio.get('21m00Tcm4TlvDq8ikWAM', 'VW7YKqPnjY4h39yTbx2L', {
  removeBackgroundNoise: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— Sample ID to be used

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.voices.pvc.samples.GetAudioRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Speakers

<details><summary><code>client.voices.pvc.samples.speakers.<a href="/src/api/resources/voices/resources/pvc/resources/samples/resources/speakers/client/Client.ts">get</a>(voiceId, sampleId) -> ElevenLabs.SpeakerSeparationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the status of the speaker separation process and the list of detected speakers if complete.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.samples.speakers.get('21m00Tcm4TlvDq8ikWAM', 'VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— Sample ID to be used

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeakersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.pvc.samples.speakers.<a href="/src/api/resources/voices/resources/pvc/resources/samples/resources/speakers/client/Client.ts">separate</a>(voiceId, sampleId) -> ElevenLabs.StartSpeakerSeparationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start speaker separation process for a sample

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.samples.speakers.separate('21m00Tcm4TlvDq8ikWAM', 'VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— Sample ID to be used

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeakersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Audio

<details><summary><code>client.voices.pvc.samples.speakers.audio.<a href="/src/api/resources/voices/resources/pvc/resources/samples/resources/speakers/resources/audio/client/Client.ts">get</a>(voiceId, sampleId, speakerId) -> ElevenLabs.SpeakerAudioResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the separated audio for a specific speaker.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.samples.speakers.audio.get(
  '21m00Tcm4TlvDq8ikWAM',
  'VW7YKqPnjY4h39yTbx2L',
  'VW7YKqPnjY4h39yTbx2L',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— Sample ID to be used

</dd>
</dl>

<dl>
<dd>

**speakerId:** `string`— Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Waveform

<details><summary><code>client.voices.pvc.samples.waveform.<a href="/src/api/resources/voices/resources/pvc/resources/samples/resources/waveform/client/Client.ts">get</a>(voiceId, sampleId) -> ElevenLabs.VoiceSampleVisualWaveformResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the visual waveform of a voice sample.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.samples.waveform.get('21m00Tcm4TlvDq8ikWAM', 'VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— Sample ID to be used

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WaveformClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Verification

<details><summary><code>client.voices.pvc.verification.<a href="/src/api/resources/voices/resources/pvc/resources/verification/client/Client.ts">request</a>(voiceId, { ...params }) -> ElevenLabs.RequestPvcManualVerificationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Request manual verification for a PVC voice.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.verification.request('21m00Tcm4TlvDq8ikWAM', {
  files: [new ArrayBuffer(0)],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VerificationClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Captcha

<details><summary><code>client.voices.pvc.verification.captcha.<a href="/src/api/resources/voices/resources/pvc/resources/verification/resources/captcha/client/Client.ts">get</a>(voiceId) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get captcha for PVC voice verification.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.verification.captcha.get('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CaptchaClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.pvc.verification.captcha.<a href="/src/api/resources/voices/resources/pvc/resources/verification/resources/captcha/client/Client.ts">verify</a>(voiceId, { ...params }) -> ElevenLabs.VerifyPvcVoiceCaptchaResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Submit captcha verification for PVC voice.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.pvc.verification.captcha.verify('21m00Tcm4TlvDq8ikWAM', {
  recording: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CaptchaClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Audio

<details><summary><code>client.voices.samples.audio.<a href="/src/api/resources/voices/resources/samples/resources/audio/client/Client.ts">get</a>(voiceId, sampleId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the audio corresponding to a sample attached to a voice.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.samples.audio.get('21m00Tcm4TlvDq8ikWAM', 'VW7YKqPnjY4h39yTbx2L');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**sampleId:** `string`— ID of the sample to be used. You can use the [Get voices](/docs/api-reference/voices/get) endpoint list all the available samples for a voice.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Collections

<details><summary><code>client.voices.collections.<a href="/src/api/resources/voices/resources/collections/client/Client.ts">list</a>() -> ElevenLabs.GetUserVoiceCollectionsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns all the voice collections the user has access to, sorted by title.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.collections.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `CollectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.collections.<a href="/src/api/resources/voices/resources/collections/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.UserVoiceCollectionResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new voice collection. The caller becomes its admin.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.collections.create({
  title: 'title',
  icon: 'icon',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateVoiceCollectionV1VoicesCollectionsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CollectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.collections.<a href="/src/api/resources/voices/resources/collections/client/Client.ts">get</a>(collectionId) -> ElevenLabs.UserVoiceCollectionResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a voice collection the user has access to.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.collections.get('collection_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**collectionId:** `string`— Collection ID.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CollectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.collections.<a href="/src/api/resources/voices/resources/collections/client/Client.ts">update</a>(collectionId, { ...params }) -> ElevenLabs.UserVoiceCollectionResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates the title and icon of a voice collection. Fields that are omitted are left unchanged. Requires editor access to the collection.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.collections.update('collection_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**collectionId:** `string`— Collection ID.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CollectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.collections.<a href="/src/api/resources/voices/resources/collections/client/Client.ts">delete</a>(collectionId) -> ElevenLabs.DeleteUserVoiceCollectionResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes a voice collection. The voices in it are not deleted. Requires admin access to the collection.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.collections.delete('collection_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**collectionId:** `string`— Collection ID.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CollectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.collections.<a href="/src/api/resources/voices/resources/collections/client/Client.ts">addVoice</a>(collectionId, voiceId) -> ElevenLabs.AddVoiceToUserVoiceCollectionResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds a voice to a voice collection. Adding a voice that is already in the collection succeeds without changes. Requires editor access to the collection.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.collections.addVoice('collection_id', '21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**collectionId:** `string`— Collection ID.

</dd>
</dl>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CollectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.collections.<a href="/src/api/resources/voices/resources/collections/client/Client.ts">removeVoice</a>(collectionId, voiceId) -> ElevenLabs.RemoveVoiceFromUserVoiceCollectionResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes a voice from a voice collection. The voice itself is not deleted. Requires editor access to the collection.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.collections.removeVoice('collection_id', '21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**collectionId:** `string`— Collection ID.

</dd>
</dl>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CollectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Settings

<details><summary><code>client.voices.settings.<a href="/src/api/resources/voices/resources/settings/client/Client.ts">getDefault</a>() -> ElevenLabs.VoiceSettings</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets the default settings for voices. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.settings.getDefault();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `SettingsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.settings.<a href="/src/api/resources/voices/resources/settings/client/Client.ts">get</a>(voiceId) -> ElevenLabs.VoiceSettings</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.settings.get('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SettingsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.voices.settings.<a href="/src/api/resources/voices/resources/settings/client/Client.ts">update</a>(voiceId, { ...params }) -> ElevenLabs.EditVoiceSettingsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Edit your settings for a specific voice. "similarity_boost" corresponds to "Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.settings.update('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.VoiceSettings`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SettingsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Accents

<details><summary><code>client.voices.accents.<a href="/src/api/resources/voices/resources/accents/client/Client.ts">get</a>({ ...params }) -> ElevenLabs.GetVoiceAccentsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets the list of available accents in the shared voice library.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.accents.get({
  language: 'language',
  modelId: 'model_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.voices.GetAccentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Ivc

<details><summary><code>client.voices.ivc.<a href="/src/api/resources/voices/resources/ivc/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AddVoiceIvcResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a voice clone and add it to your Voices

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.voices.ivc.create({
  name: 'John Smith',
  files: [new ArrayBuffer(0)],
  removeBackgroundNoise: true,
  description: 'description',
  labels: {
    labels: 'eu ex',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyAddVoiceV1VoicesAddPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IvcClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Dubbing

<details><summary><code>client.dubbing.<a href="/src/api/resources/dubbing/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.DubbingMetadataPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the dubs you have access to.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.list({
  cursor: 'cursor',
  pageSize: 100,
  dubbingStatus: 'dubbing',
  dubbingStatuses: ['queued'],
  dubbingModels: ['dubbing_v1'],
  targetLanguageCodes: ['target_language_codes'],
  creationSources: ['flow_node'],
  filterByCreator: 'personal',
  orderBy: 'created_at',
  orderDirection: 'DESCENDING',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListDubbingRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DubbingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.<a href="/src/api/resources/dubbing/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.DoDubbingResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Dubs a provided audio or video file into given language.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.create({
  targetLang: 'target_lang',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyDubAVideoOrAnAudioFileV1DubbingPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DubbingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.<a href="/src/api/resources/dubbing/client/Client.ts">get</a>(dubbingId) -> ElevenLabs.DubbingMetadataResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns metadata about a dubbing project, including whether it's still in progress or not

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.get('dubbing_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**dubbingId:** `string`— ID of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DubbingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.<a href="/src/api/resources/dubbing/client/Client.ts">delete</a>(dubbingId) -> ElevenLabs.DeleteDubbingResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes a dubbing project.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.delete('dubbing_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**dubbingId:** `string`— ID of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DubbingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Audio

<details><summary><code>client.dubbing.audio.<a href="/src/api/resources/dubbing/resources/audio/client/Client.ts">get</a>(dubbingId, languageCode) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns dub as a streamed MP3 or MP4 file. If this dub has been edited using Dubbing Studio you need to use the resource render endpoint as this endpoint only returns the original automatic dub result.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.audio.get('dubbing_id', 'language_code');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**dubbingId:** `string`— ID of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**languageCode:** `string`— ID of the language.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Project

<details><summary><code>client.dubbing.project.<a href="/src/api/resources/dubbing/resources/project/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.DubbingProjectListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the dubbing projects in your workspace that you can access, newest first, cursor-paginated. Listed projects carry no `language_ids`; fetch a project, or list its language targets, to see them.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.list({
  cursor: 'cursor',
  pageSize: 20,
  status: 'status',
  sortDirection: 'ASCENDING',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.dubbing.ListProjectRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.<a href="/src/api/resources/dubbing/resources/project/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.DubbingProjectResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a dubbing project from an uploaded file (`file`) or a source URL (`source_url`). Returns as soon as the project record exists, before the source has been fetched: the project starts `queued` and reaches `ready` once its source has been transcribed. Add a language target to it for each language you want, or pass `target_language` to queue the first one here. Creating a project incurs a minimum charge of one language: you are charged for at least one language's dubbing when the project is created, before any output exists. This charge prepays the first language target — the first target you add, or the one queued via `target_language`, consumes it — and each additional language is charged separately. Preparation can take minutes on a long source, so we recommend passing `webhook_ids` to be notified when the project turns `ready` or `failed`, rather than polling for it.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.create({
  sourceUrl: 'https://example.com/promo.mp4',
  reference: 'Q3 marketing video',
  sourceLanguage: 'en',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateDubbingProjectV1DubbingProjectPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.<a href="/src/api/resources/dubbing/resources/project/client/Client.ts">get</a>(projectId) -> ElevenLabs.DubbingProjectResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Full project detail, including the IDs of every language target under it. To follow a project to `ready`, we recommend a `webhook_ids` subscription rather than polling this endpoint.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.get('proj_1601kwkyxp0hfzvtmyxwqxx6mcy3');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project to fetch.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.<a href="/src/api/resources/dubbing/resources/project/client/Client.ts">delete</a>(projectId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a project, every language target under it, and their stored media and outputs. This cannot be undone, and a dub already running is still billed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.delete('proj_1601kwkyxp0hfzvtmyxwqxx6mcy3');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project to delete.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Language

<details><summary><code>client.dubbing.project.language.<a href="/src/api/resources/dubbing/resources/project/resources/language/client/Client.ts">list</a>(projectId, { ...params }) -> ElevenLabs.DubbingLanguageListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List a project's language targets, cursor-paginated, each with signed output URLs once it has produced an output.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.language.list('proj_1601kwkyxp0hfzvtmyxwqxx6mcy3', {
  cursor: 'cursor',
  pageSize: 20,
  status: 'status',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the parent dubbing project.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.dubbing.project.ListLanguageRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LanguageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.language.<a href="/src/api/resources/dubbing/resources/project/resources/language/client/Client.ts">create</a>(projectId, { ...params }) -> ElevenLabs.DubbingLanguageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add a language to dub a project into, and queue the dub. This is the call that produces dubbed audio, and it is billed per generation. The target is created `queued` and starts as soon as the project is `ready`, so it can be added at any point after the project is created. It inherits the project's dubbing model and cannot pick another. A project created with `webhook_ids` sends a `dubbing_language_completed` event carrying the output download URLs, so we recommend subscribing rather than polling this target to completion.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.language.create('proj_1601kwkyxp0hfzvtmyxwqxx6mcy3', {
  targetLanguage: 'es',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the parent dubbing project.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateDubbingLanguageTargetV1DubbingProjectProjectIdLanguagePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LanguageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.language.<a href="/src/api/resources/dubbing/resources/project/resources/language/client/Client.ts">get</a>(projectId, languageId) -> ElevenLabs.DubbingLanguageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Full language-target detail. Once the target reports `completed`, `outputs` carries the signed download URLs. To learn when that happens, we recommend the project's `webhook_ids` subscription rather than polling this endpoint; fetch here when a delivered URL has expired, or to reconcile after an edit.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.language.get(
  'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
  'lang_1001kwkyxp0je6ktn4knsfrasx5s',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the parent dubbing project.

</dd>
</dl>

<dl>
<dd>

**languageId:** `string`— Identifier of the language target to fetch.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LanguageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.language.<a href="/src/api/resources/dubbing/resources/project/resources/language/client/Client.ts">delete</a>(projectId, languageId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a language target and its outputs, leaving the project and its other languages intact. This cannot be undone, and a dub already running is still billed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.language.delete(
  'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
  'lang_1001kwkyxp0je6ktn4knsfrasx5s',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the parent dubbing project.

</dd>
</dl>

<dl>
<dd>

**languageId:** `string`— Identifier of the language target to delete.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LanguageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Transcript

<details><summary><code>client.dubbing.project.language.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/language/resources/transcript/client/Client.ts">get</a>(projectId, languageId) -> ElevenLabs.DubbingTargetTranscriptResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

A language target's transcript: source segments with their translations. Available once the target has produced an output. Returns a conflict while the target is still on its first dub, since it has no translations to return yet.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.language.transcript.get(
  'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
  'lang_1001kwkyxp0je6ktn4knsfrasx5s',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**languageId:** `string`— Identifier of the language target.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.language.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/language/resources/transcript/client/Client.ts">updateSegment</a>(projectId, languageId, segmentId, { ...params }) -> ElevenLabs.DubbingTargetSegmentUpdateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Enterprise only. Edit a segment's translation for a language target. Omitted fields are left unchanged; an explicit null clears the field. Bumps the target's `revision` and marks it `stale` if it had already completed. The source transcript and the project's other languages are untouched, and no audio changes until you regenerate the target.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.language.transcript.updateSegment(
  'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
  'lang_1001kwkyxp0je6ktn4knsfrasx5s',
  '0199a3f0-1c2d-7abc-8def-0123456789ab',
  {
    translation: 'Bienvenido a nuestra última demostración de producto.',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**languageId:** `string`— Identifier of the language target.

</dd>
</dl>

<dl>
<dd>

**segmentId:** `string`— Identifier of the segment to edit.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.DubbingTargetSegmentUpdateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.language.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/language/resources/transcript/client/Client.ts">updateSegments</a>(projectId, languageId, { ...params }) -> ElevenLabs.DubbingBulkTargetSegmentUpdateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Enterprise only. Edit several segments' translations for a language target in one atomic request: every edit applies or none does. Bumps the target's `revision` and marks it `stale` if it had already completed. The source transcript and the project's other languages are untouched, and no audio changes until you regenerate the target.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.language.transcript.updateSegments(
  'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
  'lang_1001kwkyxp0je6ktn4knsfrasx5s',
  {
    segments: {
      '0199a3f0-1c2d-7abc-8def-0123456789ab': {
        translation: 'Bienvenido a nuestra última demostración de producto.',
      },
      '0199a3f0-3e4f-7abc-8def-0123456789cd': {
        translation: 'Empecemos.',
      },
    },
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**languageId:** `string`— Identifier of the language target.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.DubbingBulkTargetSegmentUpdateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.language.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/language/resources/transcript/client/Client.ts">regenerate</a>(projectId, languageId, { ...params }) -> ElevenLabs.DubbingRegenerateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Enterprise only. Re-dub a target from its edited transcript, re-synthesizing only the edited regions plus any segments named in `segment_ids` (charged like a generation, less the free-regeneration allowance). Name unedited segments in `segment_ids` to get a fresh take of them. Accepted asynchronously: the target returns to `processing` and sends a `dubbing_language_completed` event to the project's `webhook_ids` when the re-dub lands, carrying the new output URLs. Returns a conflict when the target has no edits to apply and no `segment_ids` are given — nothing is dispatched and nothing is charged.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.language.transcript.regenerate(
  'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
  'lang_1001kwkyxp0je6ktn4knsfrasx5s',
  {
    segmentIds: ['0199a3f0-3e4f-7abc-8def-0123456789cd'],
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**languageId:** `string`— Identifier of the language target.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Transcript

<details><summary><code>client.dubbing.project.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/transcript/client/Client.ts">get</a>(projectId) -> ElevenLabs.DubbingSourceTranscriptResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The project's source transcript, as editable segments. Available once the project is `ready`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.transcript.get('proj_1601kwkyxp0hfzvtmyxwqxx6mcy3');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/transcript/client/Client.ts">updateSegment</a>(projectId, segmentId, { ...params }) -> ElevenLabs.DubbingSourceSegmentUpdateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Enterprise only. Edit a source segment's text, speaker, or timing. Omitted fields are left unchanged. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.transcript.updateSegment(
  'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
  '0199a3f0-1c2d-7abc-8def-0123456789ab',
  {
    text: 'Welcome to our latest product demo.',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**segmentId:** `string`— Identifier of the segment to edit.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.DubbingSegmentUpdateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/transcript/client/Client.ts">deleteSegment</a>(projectId, segmentId) -> ElevenLabs.DubbingTranscriptRevisionResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Enterprise only. Remove a source segment from the transcript so it is no longer dubbed. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.transcript.deleteSegment(
  'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
  '0199a3f0-1c2d-7abc-8def-0123456789ab',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**segmentId:** `string`— Identifier of the segment to remove.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/transcript/client/Client.ts">updateSegments</a>(projectId, { ...params }) -> ElevenLabs.DubbingBulkSourceSegmentUpdateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Enterprise only. Edit several source segments' text, speaker, or timing in one atomic request: every edit applies or none does. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.transcript.updateSegments('proj_1601kwkyxp0hfzvtmyxwqxx6mcy3', {
  segments: {
    '0199a3f0-1c2d-7abc-8def-0123456789ab': {
      text: 'Welcome to our latest product demo.',
    },
    '0199a3f0-3e4f-7abc-8def-0123456789cd': {
      speakerId: 'narrator',
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.DubbingBulkSegmentUpdateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.dubbing.project.transcript.<a href="/src/api/resources/dubbing/resources/project/resources/transcript/client/Client.ts">createSegment</a>(projectId, { ...params }) -> ElevenLabs.DubbingSourceSegmentUpdateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Enterprise only. Add a new source segment to the transcript. Its span must lie within the source media, last between 0.1 and 25 seconds, and not overlap another segment by the same speaker. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.project.transcript.createSegment('proj_1601kwkyxp0hfzvtmyxwqxx6mcy3', {
  text: 'Thanks for watching.',
  speakerId: 'default_speaker',
  startS: 42,
  endS: 44,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— Identifier of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.DubbingSegmentCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Transcripts

<details><summary><code>client.dubbing.transcripts.<a href="/src/api/resources/dubbing/resources/transcripts/client/Client.ts">get</a>(dubbingId, languageCode, formatType) -> ElevenLabs.DubbingTranscriptsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Fetch the transcript for one of the languages in a dub.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.dubbing.transcripts.get('dubbing_id', 'source', 'srt');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**dubbingId:** `string`— ID of the dubbing project.

</dd>
</dl>

<dl>
<dd>

**languageCode:** `string`— ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.

</dd>
</dl>

<dl>
<dd>

**formatType:** `ElevenLabs.GetTranscriptsRequestFormatType`— Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Agents

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreateAgentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create an agent from a config object

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.create({
  enableVersioning: true,
  conversationConfig: {
    asr: {},
    turn: {
      softTimeoutConfig: {
        llmGeneratedMessagePromptOverride: 'llm_generated_message_prompt_override',
      },
    },
    tts: {},
    conversation: {},
    vad: {},
    agent: {
      prompt: {
        builtInTools: {
          transferToAgent: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          updateState: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          endCall: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          languageDetection: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          transferToNumber: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          skipTurn: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          playKeypadTouchTone: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          voicemailDetection: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
        },
        knowledgeBase: [
          {
            type: 'file',
            name: 'name',
            id: 'id',
          },
        ],
        rag: {
          maxVectorDistance: 0.5,
          maxDocumentsLength: 50000,
          maxRetrievedRagChunksCount: 5,
          numCandidates: 4886,
          queryRewritePromptOverride: 'query_rewrite_prompt_override',
        },
      },
    },
  },
  platformSettings: {
    evaluation: {
      criteria: [
        {
          id: 'id',
          name: 'name',
          conversationGoalPrompt: 'conversation_goal_prompt',
        },
      ],
    },
    widget: {},
    overrides: {},
    workspaceOverrides: {
      conversationInitiationClientDataWebhook: {
        url: 'url',
        requestHeaders: {
          request_headers: 'molli',
        },
      },
    },
    testing: {},
    auth: {},
    callLimits: {},
    privacy: {},
  },
  workflow: {},
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateAgentV1ConvaiAgentsCreatePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">get</a>(agentId, { ...params }) -> ElevenLabs.GetAgentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve config for an agent

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.get('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  versionId: 'version_id',
  branchId: 'branch_id',
  includeProcedureGeneratedWorkflowElements: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.GetAgentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">update</a>(agentId, { ...params }) -> ElevenLabs.GetAgentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Patches an Agent settings

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.update('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  enableVersioningIfNotEnabled: true,
  branchId: 'branch_id',
  includeProcedureGeneratedWorkflowElements: true,
  conversationConfig: {
    asr: {},
    turn: {
      softTimeoutConfig: {
        llmGeneratedMessagePromptOverride: 'llm_generated_message_prompt_override',
      },
    },
    tts: {},
    conversation: {},
    vad: {},
    agent: {
      prompt: {
        builtInTools: {
          transferToAgent: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          updateState: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          endCall: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          languageDetection: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          transferToNumber: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          skipTurn: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          playKeypadTouchTone: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
          voicemailDetection: {
            name: 'name',
            assignments: [
              {
                dynamicVariable: 'dynamic_variable',
                valuePath: 'value_path',
              },
            ],
            params: {},
          },
        },
        knowledgeBase: [
          {
            type: 'file',
            name: 'name',
            id: 'id',
          },
        ],
        rag: {
          maxVectorDistance: 0.5,
          maxDocumentsLength: 50000,
          maxRetrievedRagChunksCount: 5,
          numCandidates: 4886,
          queryRewritePromptOverride: 'query_rewrite_prompt_override',
        },
      },
    },
  },
  platformSettings: {
    evaluation: {
      criteria: [
        {
          id: 'id',
          name: 'name',
          conversationGoalPrompt: 'conversation_goal_prompt',
        },
      ],
    },
    widget: {},
    overrides: {},
    workspaceOverrides: {
      conversationInitiationClientDataWebhook: {
        url: 'url',
        requestHeaders: {
          request_headers: 'molli',
        },
      },
    },
    testing: {},
    auth: {},
    callLimits: {},
    privacy: {},
  },
  workflow: {},
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateAgentRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">delete</a>(agentId, { ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an agent

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.delete('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  force: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.DeleteAgentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetAgentsPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of your agents and their metadata.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.list({
  pageSize: 30,
  search: 'search',
  archived: true,
  showOnlyOwnedAgents: true,
  createdByUserId: 'created_by_user_id',
  tags: ['tags'],
  sortDirection: 'asc',
  sortBy: 'name',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListAgentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">duplicate</a>(agentId, { ...params }) -> ElevenLabs.CreateAgentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new agent by duplicating an existing one. The new agent gets a copy of every unarchived branch of the source agent, each with the same name and description and starting from the latest version on that branch. The live traffic split is copied onto the new branches, with any share held by a branch that was not copied moved to main. Version history, drafts, archived branches, past traffic splits and experiments are not copied.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.duplicate('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyDuplicateAgentV1ConvaiAgentsAgentIdDuplicatePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">runTests</a>(agentId, { ...params }) -> ElevenLabs.GetTestSuiteInvocationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Run selected tests on the agent with provided configuration. If the agent configuration is provided, it will be used to override default agent configuration.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.runTests('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  tests: [
    {
      testId: 'test_id',
    },
  ],
  agentConfigOverride: {
    conversationConfig: {
      asr: {},
      turn: {
        softTimeoutConfig: {
          llmGeneratedMessagePromptOverride: 'llm_generated_message_prompt_override',
        },
      },
      tts: {},
      conversation: {},
      vad: {},
      agent: {
        prompt: {
          builtInTools: {
            transferToAgent: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            updateState: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            endCall: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            languageDetection: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            transferToNumber: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            skipTurn: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            playKeypadTouchTone: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            voicemailDetection: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
          },
          knowledgeBase: [
            {
              type: 'file',
              name: 'name',
              id: 'id',
            },
          ],
          rag: {
            maxVectorDistance: 0.5,
            maxDocumentsLength: 50000,
            maxRetrievedRagChunksCount: 5,
            numCandidates: 4886,
            queryRewritePromptOverride: 'query_rewrite_prompt_override',
          },
        },
      },
    },
    platformSettings: {
      evaluation: {
        criteria: [
          {
            id: 'id',
            name: 'name',
            conversationGoalPrompt: 'conversation_goal_prompt',
          },
        ],
      },
      widget: {},
      overrides: {},
      workspaceOverrides: {
        conversationInitiationClientDataWebhook: {
          url: 'url',
          requestHeaders: {
            request_headers: 'molli',
          },
        },
      },
      testing: {},
      auth: {},
      callLimits: {},
      privacy: {},
    },
    workflow: {},
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.RunAgentTestsRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">ragIndexOverview</a>() -> ElevenLabs.RagIndexOverviewResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Provides total size and other information of RAG indexes used by knowledgebase documents

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.ragIndexOverview();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">getDocumentRagIndexes</a>(documentationId) -> ElevenLabs.RagDocumentIndexesResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Provides information about all RAG indexes of the specified knowledgebase document.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.getDocumentRagIndexes('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">deleteDocumentRagIndex</a>(documentationId, ragIndexId) -> ElevenLabs.RagDocumentIndexResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete RAG index for the knowledgebase document.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.deleteDocumentRagIndex('21m00Tcm4TlvDq8ikWAM', '21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**ragIndexId:** `string`— The id of RAG index of document from the knowledge base.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Conversations

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">getSignedUrl</a>({ ...params }) -> ElevenLabs.ConversationSignedUrlResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a signed url to start a conversation with an agent with an agent that requires authorization

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.getSignedUrl({
  agentId: 'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  includeConversationId: true,
  branchId: 'branch_id',
  versionId: 'version_id',
  environment: 'environment',
  debugEventsRequest: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetSignedUrlConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">getWebrtcToken</a>({ ...params }) -> ElevenLabs.TokenResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a WebRTC session token for real-time communication.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.getWebrtcToken({
  agentId: 'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  participantName: 'participant_name',
  branchId: 'branch_id',
  versionId: 'version_id',
  environment: 'environment',
  debugEventsRequest: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetWebrtcTokenConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetConversationsPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all conversations of agents that user owns. With option to restrict to a specific agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.list({
  cursor: 'cursor',
  agentId: 'agent_id',
  visitedAgentIds: ['visited_agent_ids'],
  visitedAgentBranchIds: ['visited_agent_branch_ids'],
  triggeredProcedureIds: ['triggered_procedure_ids'],
  callSuccessful: 'success',
  callStartBeforeUnix: 10,
  callStartAfterUnix: 10,
  callDurationMinSecs: 10,
  callDurationMaxSecs: 4,
  ratingMax: 4,
  ratingMin: 3,
  hasFeedbackComment: true,
  userId: 'user_id',
  evaluationParams: ['evaluation_params'],
  dataCollectionParams: ['data_collection_params'],
  dynamicVariableParams: ['dynamic_variable_params'],
  dataCollectionFilter: 'data_collection_filter',
  dynamicVariableFilter: 'dynamic_variable_filter',
  dataCollectionIds: ['data_collection_ids'],
  evaluationCriteriaIds: ['evaluation_criteria_ids'],
  toolNames: ['tool_names'],
  toolNamesSuccessful: ['tool_names_successful'],
  toolNamesErrored: ['tool_names_errored'],
  toolIds: ['tool_ids'],
  toolIdsSuccessful: ['tool_ids_successful'],
  toolIdsErrored: ['tool_ids_errored'],
  includeInvalidToolCalls: true,
  mainLanguages: ['main_languages'],
  phoneNumberIds: ['phone_number_ids'],
  whatsappPhoneNumberIds: ['whatsapp_phone_number_ids'],
  pageSize: 30,
  summaryMode: 'exclude',
  search: 'search',
  conversationInitiationSource: 'unknown',
  textOnly: true,
  conversationProductType: 'agents',
  branchId: 'branch_id',
  versionId: 'version_id',
  parentConversationId: 'parent_conversation_id',
  topicIds: ['topic_ids'],
  excludeStatuses: ['initiated'],
  tagIds: ['tag_ids'],
  workflowNodeEnteredId: 'workflow_node_entered_id',
  terminationReasons: ['termination_reasons'],
  guardrailTypes: ['custom'],
  customGuardrailNames: ['custom_guardrail_names'],
  sortDirection: 'asc',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreateAgentConversationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a text conversation with an agent. This does not run the agent, and the agent sends no first message. This endpoint is in alpha and may change.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.create({
  agent: {
    type: 'persisted',
    agentId: 'agent_id',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateAgentConversationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">resolve</a>({ ...params }) -> ElevenLabs.GetConversationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Resolve a conversation URL (a Slack message URL or a Zendesk ticket URL) to the deterministic conversation ID for the given agent, then confirm the conversation exists.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.resolve({
  agentId: 'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  reference: 'https://your-domain.zendesk.com/agent/tickets/12345',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ResolveConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">get</a>(conversationId, { ...params }) -> ElevenLabs.GetConversationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the details of a particular conversation

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.get('21m00Tcm4TlvDq8ikWAM', {
  format: 'json',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of the conversation you're taking the action on.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">delete</a>(conversationId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a particular conversation

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.delete('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of the conversation you're taking the action on.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">getSummary</a>(conversationId, { ...params }) -> ElevenLabs.GetConversationSummaryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a lightweight summary of a conversation: its title, the generated transcript summary, whether the call was successful, and — only when the conversation is short — the plain chat messages. Tool calls, tool results, and contextual updates are omitted so the response stays small. Use this instead of the full conversation endpoint when you only need the gist (e.g. an agent reading many conversations); use GET /v1/convai/conversations/{conversation_id} when you need the full transcript with tool calls and contextual updates.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.getSummary('21m00Tcm4TlvDq8ikWAM', {
  maxMessages: 40,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of the conversation you're taking the action on.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetSummaryConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">getSipMessages</a>(conversationId, { ...params }) -> ElevenLabs.GetSipLogMessagesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get SIP messages associated with a conversation's phone call

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.getSipMessages('21m00Tcm4TlvDq8ikWAM', {
  pageSize: 20,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of the conversation you're taking the action on.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetSipMessagesConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">sendMessage</a>(conversationId, { ...params }) -> ElevenLabs.ConversationTurn</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Send input to a conversation, and wait until the agent finishes or waits on client tool results. With `background` set to true, the endpoint returns 202 when the server admits the turn. Then stream the turn's events with `Last-Event-ID` set to the `stream_cursor`. This endpoint is in alpha and may change.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.sendMessage('conversation_id', {
  input: [
    {
      type: 'user_message',
      content: [
        {
          type: 'text',
          text: 'text',
        },
      ],
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The Conversation ID

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.SendConversationMessageRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">sendMessageStream</a>(conversationId, { ...params }) -> core.Stream&lt;ElevenLabs.StreamEnvelope&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Send input to a conversation, and stream the events of the request as server-sent events. The last event is `stream_ended`, which has the outcome of the turn. This endpoint is in alpha and may change.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.agents.conversations.sendMessageStream('conversation_id', {
  input: [
    {
      type: 'user_message',
      content: [
        {
          type: 'text',
          text: 'text',
        },
      ],
    },
  ],
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The Conversation ID

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.SendConversationMessageStreamRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">getTurn</a>(conversationId, turnId) -> ElevenLabs.ConversationTurn</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the status and output of a turn. The status comes from the stored transcript, so a turn that failed after the agent started can show as completed. Only the `stream_ended` event has the real outcome. This endpoint is in alpha and may change.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.getTurn('conversation_id', '1742620');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The Conversation ID

</dd>
</dl>

<dl>
<dd>

**turnId:** `string`— The Turn ID

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">stopTurn</a>(conversationId, { ...params }) -> ElevenLabs.ConversationTurn</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stop the latest turn of a conversation, and wait until it ends. The turn then has the `interrupted` status, or its own status if it ended before the stop. If the turn does not end in time, the endpoint returns 202 and `in_progress`. This endpoint is in alpha and may change.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.stopTurn('conversation_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The Conversation ID

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.StopConversationTurnRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.<a href="/src/api/resources/agents/resources/conversations/client/Client.ts">streamTurnEvents</a>(conversationId, turnId, { ...params }) -> core.Stream&lt;ElevenLabs.StreamEnvelope&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream the events of a turn as server-sent events. Send `Last-Event-ID` to resume after an event. The server keeps events for about an hour. This endpoint is in alpha and may change.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.agents.conversations.streamTurnEvents('conversation_id', '641496', {
  lastEventId: 'Last-Event-ID',
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The Conversation ID

</dd>
</dl>

<dl>
<dd>

**turnId:** `string`— The Turn ID

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.StreamTurnEventsConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Audio

<details><summary><code>client.agents.conversations.audio.<a href="/src/api/resources/agents/resources/conversations/resources/audio/client/Client.ts">get</a>(conversationId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the audio recording of a particular conversation

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.audio.get('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of the conversation you're taking the action on.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Files

<details><summary><code>client.agents.conversations.files.<a href="/src/api/resources/agents/resources/conversations/resources/files/client/Client.ts">get</a>(conversationId, fileId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Download a file the user attached to a conversation, including while the conversation is still active.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.files.get('21m00Tcm4TlvDq8ikWAM', 'file_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of the conversation you're taking the action on.

</dd>
</dl>

<dl>
<dd>

**fileId:** `string`— The file ID returned when it was uploaded.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FilesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.files.<a href="/src/api/resources/agents/resources/conversations/resources/files/client/Client.ts">delete</a>(conversationId, fileId) -> ElevenLabs.ConvAiFileUploadResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove a file upload from a conversation. Only possible if the file hasn't already been used in the conversation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.files.delete('conversation_id', 'file_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`

</dd>
</dl>

<dl>
<dd>

**fileId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FilesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.files.<a href="/src/api/resources/agents/resources/conversations/resources/files/client/Client.ts">create</a>(conversationId, { ...params }) -> ElevenLabs.ConvAiFileUploadResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upload an image, PDF, or text file for a conversation. Returns a unique file ID that can be used to reference the file in the conversation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.files.create('conversation_id', {
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUploadFileV1ConvaiConversationsConversationIdFilesPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FilesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Feedback

<details><summary><code>client.agents.conversations.feedback.<a href="/src/api/resources/agents/resources/conversations/resources/feedback/client/Client.ts">create</a>(conversationId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Send the feedback for the given conversation

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.feedback.create('21m00Tcm4TlvDq8ikWAM', {
  feedback: 'like',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of the conversation you're taking the action on.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.ConversationFeedbackRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FeedbackClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Messages

<details><summary><code>client.agents.conversations.messages.<a href="/src/api/resources/agents/resources/conversations/resources/messages/client/Client.ts">textSearch</a>({ ...params }) -> ElevenLabs.MessagesSearchResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Search through conversation transcript messages by full-text and fuzzy search

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.messages.textSearch({
  textQuery: 'refund policy',
  agentId: 'agent_id',
  visitedAgentIds: ['visited_agent_ids'],
  visitedAgentBranchIds: ['visited_agent_branch_ids'],
  triggeredProcedureIds: ['triggered_procedure_ids'],
  callSuccessful: 'success',
  callStartBeforeUnix: 8,
  callStartAfterUnix: 3,
  callDurationMinSecs: 8,
  callDurationMaxSecs: 6,
  ratingMax: 1,
  ratingMin: 3,
  hasFeedbackComment: true,
  userId: 'user_id',
  evaluationParams: ['evaluation_params'],
  dataCollectionParams: ['data_collection_params'],
  dynamicVariableParams: ['dynamic_variable_params'],
  toolNames: ['tool_names'],
  toolNamesSuccessful: ['tool_names_successful'],
  toolNamesErrored: ['tool_names_errored'],
  toolIds: ['tool_ids'],
  toolIdsSuccessful: ['tool_ids_successful'],
  toolIdsErrored: ['tool_ids_errored'],
  includeInvalidToolCalls: true,
  mainLanguages: ['main_languages'],
  phoneNumberIds: ['phone_number_ids'],
  whatsappPhoneNumberIds: ['whatsapp_phone_number_ids'],
  excludeStatuses: ['initiated'],
  terminationReasons: ['termination_reasons'],
  pageSize: 20,
  summaryMode: 'exclude',
  conversationInitiationSource: 'unknown',
  textOnly: true,
  conversationProductType: 'agents',
  branchId: 'branch_id',
  versionId: 'version_id',
  topicIds: ['topic_ids'],
  sortBy: 'search_score',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.conversations.TextSearchMessagesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MessagesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.messages.<a href="/src/api/resources/agents/resources/conversations/resources/messages/client/Client.ts">search</a>({ ...params }) -> ElevenLabs.MessagesSearchResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Search conversation transcripts by semantic similarity to surface relevant messages based on meaning and intent, rather than exact keyword matches

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.messages.search({
  textQuery: 'Customer asking to cancel and get money back',
  agentId: 'agent_id',
  branchId: 'branch_id',
  pageSize: 20,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.conversations.SearchMessagesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MessagesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Tags

<details><summary><code>client.agents.conversations.tags.<a href="/src/api/resources/agents/resources/conversations/resources/tags/client/Client.ts">assign</a>(conversationId, { ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Assign one or more conversation tags to a conversation. Tags that are already assigned are ignored. Tags must belong to the same workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.tags.assign('conversation_id', {
  tagIds: ['tag_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AssignConversationTagsRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.tags.<a href="/src/api/resources/agents/resources/conversations/resources/tags/client/Client.ts">unassign</a>(conversationId, tagId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove a single conversation tag from a conversation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.tags.unassign('conversation_id', 'tag_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`

</dd>
</dl>

<dl>
<dd>

**tagId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.tags.<a href="/src/api/resources/agents/resources/conversations/resources/tags/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetConversationTagsPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List conversation tags for the workspace, ordered by most recently created first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.tags.list({
  pageSize: 100,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.conversations.ListTagsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.tags.<a href="/src/api/resources/agents/resources/conversations/resources/tags/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ConversationTagResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new conversation tag for the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.tags.create({
  title: 'title',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateConversationTagRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.tags.<a href="/src/api/resources/agents/resources/conversations/resources/tags/client/Client.ts">get</a>(tagId) -> ElevenLabs.ConversationTagResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a conversation tag by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.tags.get('tag_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**tagId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.tags.<a href="/src/api/resources/agents/resources/conversations/resources/tags/client/Client.ts">update</a>(tagId, { ...params }) -> ElevenLabs.ConversationTagResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a conversation tag's title and/or description. Restricted to the tag owner or a workspace admin.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.tags.update('tag_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**tagId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.PatchConversationTagRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.tags.<a href="/src/api/resources/agents/resources/conversations/resources/tags/client/Client.ts">delete</a>(tagId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a conversation tag. Restricted to the tag owner or a workspace admin.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.tags.delete('tag_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**tagId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Topics

<details><summary><code>client.agents.conversations.topics.<a href="/src/api/resources/agents/resources/conversations/resources/topics/client/Client.ts">get</a>(agentId, { ...params }) -> ElevenLabs.GetAgentTopicsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the latest topic discovery run results for a given agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.topics.get('agent_id', {
  pageSize: 18,
  sortBy: 'conversations',
  sortDirection: 'asc',
  fromUnixSecs: 10,
  toUnixSecs: 2,
  includeEvaluationCriteria: true,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the agent

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.conversations.GetTopicsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TopicsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Analysis

<details><summary><code>client.agents.conversations.analysis.<a href="/src/api/resources/agents/resources/conversations/resources/analysis/client/Client.ts">run</a>(conversationId) -> ElevenLabs.GetConversationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Run the analysis for a conversation using the agent's current evaluation criteria and data collection settings.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.analysis.run('conversation_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— ID of the conversation

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.conversations.analysis.<a href="/src/api/resources/agents/resources/conversations/resources/analysis/client/Client.ts">runEvaluation</a>(conversationId, { ...params }) -> ElevenLabs.GetConversationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Rerun a specific evaluation for a conversation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.conversations.analysis.runEvaluation('conversation_id', {
  evaluationId: 'evaluation_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— ID of the conversation

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.RunConversationEvaluationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Settings

<details><summary><code>client.agents.settings.<a href="/src/api/resources/agents/resources/settings/client/Client.ts">get</a>() -> ElevenLabs.GetConvAiSettingsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve Convai settings for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.settings.get();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `SettingsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.settings.<a href="/src/api/resources/agents/resources/settings/client/Client.ts">update</a>({ ...params }) -> ElevenLabs.GetConvAiSettingsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update Convai settings for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.settings.update({
  conversationInitiationClientDataWebhook: {
    url: 'url',
    requestHeaders: {
      request_headers: 'molli',
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.PatchConvAiSettingsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SettingsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Settings

<details><summary><code>client.agents.dashboard.settings.<a href="/src/api/resources/agents/resources/dashboard/resources/settings/client/Client.ts">get</a>() -> ElevenLabs.GetConvAiDashboardSettingsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve Convai dashboard settings for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.dashboard.settings.get();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `SettingsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.dashboard.settings.<a href="/src/api/resources/agents/resources/dashboard/resources/settings/client/Client.ts">update</a>({ ...params }) -> ElevenLabs.GetConvAiDashboardSettingsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update Convai dashboard settings for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.dashboard.settings.update();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.PatchConvAiDashboardSettingsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SettingsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Twilio

<details><summary><code>client.agents.twilio.<a href="/src/api/resources/agents/resources/twilio/client/Client.ts">outboundCall</a>({ ...params }) -> ElevenLabs.TwilioOutboundCallResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Handle an outbound call via Twilio

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.twilio.outboundCall({
  agentId: 'agent_id',
  agentPhoneNumberId: 'agent_phone_number_id',
  toNumber: 'to_number',
  conversationInitiationClientData: {
    conversationConfigOverride: {
      asr: {},
      turn: {
        softTimeoutConfig: {},
      },
      tts: {},
      conversation: {},
      agent: {
        prompt: {
          knowledgeBase: [
            {
              type: 'file',
              name: 'name',
              id: 'id',
            },
          ],
        },
      },
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TwilioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.twilio.<a href="/src/api/resources/agents/resources/twilio/client/Client.ts">registerCall</a>({ ...params }) -> string</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Register a Twilio call and return TwiML to connect the call

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.twilio.registerCall({
  agentId: 'agent_id',
  fromNumber: 'from_number',
  toNumber: 'to_number',
  conversationInitiationClientData: {
    conversationConfigOverride: {
      asr: {},
      turn: {
        softTimeoutConfig: {},
      },
      tts: {},
      conversation: {},
      agent: {
        prompt: {
          knowledgeBase: [
            {
              type: 'file',
              name: 'name',
              id: 'id',
            },
          ],
        },
      },
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TwilioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Exotel

<details><summary><code>client.agents.exotel.<a href="/src/api/resources/agents/resources/exotel/client/Client.ts">outboundCall</a>({ ...params }) -> ElevenLabs.ExotelOutboundCallResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Handle an outbound call via Exotel Connect API

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.exotel.outboundCall({
  agentId: 'agent_id',
  agentPhoneNumberId: 'agent_phone_number_id',
  toNumber: 'to_number',
  conversationInitiationClientData: {
    conversationConfigOverride: {
      asr: {},
      turn: {
        softTimeoutConfig: {},
      },
      tts: {},
      conversation: {},
      agent: {
        prompt: {
          knowledgeBase: [
            {
              type: 'file',
              name: 'name',
              id: 'id',
            },
          ],
        },
      },
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ExotelClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Whatsapp

<details><summary><code>client.agents.whatsapp.<a href="/src/api/resources/agents/resources/whatsapp/client/Client.ts">outboundCall</a>({ ...params }) -> ElevenLabs.WhatsAppOutboundCallResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Make an outbound call via WhatsApp

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.whatsapp.outboundCall({
  whatsappPhoneNumberId: 'whatsapp_phone_number_id',
  whatsappUserId: 'whatsapp_user_id',
  whatsappCallPermissionRequestTemplateName: 'whatsapp_call_permission_request_template_name',
  whatsappCallPermissionRequestTemplateLanguageCode:
    'whatsapp_call_permission_request_template_language_code',
  agentId: 'agent_id',
  conversationInitiationClientData: {
    conversationConfigOverride: {
      asr: {},
      turn: {
        softTimeoutConfig: {},
      },
      tts: {},
      conversation: {},
      agent: {
        prompt: {
          knowledgeBase: [
            {
              type: 'file',
              name: 'name',
              id: 'id',
            },
          ],
        },
      },
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WhatsappClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.whatsapp.<a href="/src/api/resources/agents/resources/whatsapp/client/Client.ts">outboundMessage</a>({ ...params }) -> ElevenLabs.WhatsAppOutboundMessageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Send an outbound message via WhatsApp

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.whatsapp.outboundMessage({
  whatsappPhoneNumberId: 'whatsapp_phone_number_id',
  whatsappUserId: 'whatsapp_user_id',
  templateName: 'template_name',
  templateLanguageCode: 'template_language_code',
  templateParams: [
    {
      parameters: [
        {
          text: 'text',
        },
      ],
    },
  ],
  agentId: 'agent_id',
  conversationInitiationClientData: {
    conversationConfigOverride: {
      asr: {},
      turn: {
        softTimeoutConfig: {},
      },
      tts: {},
      conversation: {},
      agent: {
        prompt: {
          knowledgeBase: [
            {
              type: 'file',
              name: 'name',
              id: 'id',
            },
          ],
        },
      },
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WhatsappClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Summaries

<details><summary><code>client.agents.summaries.<a href="/src/api/resources/agents/resources/summaries/client/Client.ts">get</a>({ ...params }) -> Record<string, ElevenLabs.GetSummariesResponseValue></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns summaries for the specified agents.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.summaries.get({
  agentIds: ['agent_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetSummariesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SummariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## KnowledgeBase

<details><summary><code>client.agents.knowledgeBase.<a href="/src/api/resources/agents/resources/knowledgeBase/client/Client.ts">size</a>(agentId) -> ElevenLabs.GetAgentKnowledgebaseSizeResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the number of pages in the agent's knowledge base.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.size('agent_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeBaseClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.<a href="/src/api/resources/agents/resources/knowledgeBase/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetKnowledgeBaseListResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a list of available knowledge base documents

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.list({
  pageSize: 30,
  search: 'search',
  showOnlyOwnedDocuments: true,
  createdByUserId: 'created_by_user_id',
  types: ['file'],
  parentFolderId: 'parent_folder_id',
  ancestorFolderId: 'ancestor_folder_id',
  foldersFirst: true,
  sortDirection: 'asc',
  sortBy: 'name',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListKnowledgeBaseRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeBaseClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.<a href="/src/api/resources/agents/resources/knowledgeBase/client/Client.ts">getOrCreateRagIndexes</a>({ ...params }) -> Record<string, ElevenLabs.GetOrCreateRagIndexesKnowledgeBaseResponseValue></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves and/or creates RAG indexes for multiple knowledge base documents in a single request. Maximum 100 items per request.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.getOrCreateRagIndexes({
  items: [
    {
      documentId: 'document_id',
      createIfMissing: true,
      model: 'e5_mistral_7b_instruct',
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeBaseClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.<a href="/src/api/resources/agents/resources/knowledgeBase/client/Client.ts">search</a>({ ...params }) -> ElevenLabs.KnowledgeBaseContentSearchResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Fuzzy text search over knowledge base document content

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.search({
  query: 'query',
  pageSize: 30,
  types: ['file'],
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.SearchKnowledgeBaseRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeBaseClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Documents

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">createFromUrl</a>({ ...params }) -> ElevenLabs.AddKnowledgeBaseResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a knowledge base document generated by scraping the given webpage.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.createFromUrl({
  url: 'url',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">createFromFile</a>({ ...params }) -> ElevenLabs.AddKnowledgeBaseResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a knowledge base document generated form the uploaded file.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.createFromFile({
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">createFromText</a>({ ...params }) -> ElevenLabs.AddKnowledgeBaseResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a knowledge base document containing the provided text.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.createFromText({
  text: 'text',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">createFolder</a>({ ...params }) -> ElevenLabs.AddKnowledgeBaseResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a folder used for grouping documents together.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.createFolder({
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">get</a>(documentationId, { ...params }) -> ElevenLabs.GetDocumentsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get details about a specific documentation making up the agent's knowledge base

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.get('21m00Tcm4TlvDq8ikWAM', {
  agentId: 'agent_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.knowledgeBase.GetDocumentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">update</a>(documentationId, { ...params }) -> ElevenLabs.UpdateDocumentsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update the name, content and/or auto-sync settings of a document.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.update('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">delete</a>(documentationId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a document or folder from the knowledge base.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.delete('21m00Tcm4TlvDq8ikWAM', {
  force: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.knowledgeBase.DeleteDocumentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">getChunkingOverride</a>(documentationId) -> ElevenLabs.GetDocumentChunkingOverrideResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the stored and effective RAG chunking overrides for a document or folder.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.getChunkingOverride('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">updateChunkingOverride</a>(documentationId, { ...params }) -> ElevenLabs.UpdateDocumentChunkingOverrideResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Set or clear the RAG chunking override for a document or folder.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.updateChunkingOverride('21m00Tcm4TlvDq8ikWAM', {
  chunkingOverride: {},
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateDocumentChunkingOverrideRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">getAgents</a>(documentationId, { ...params }) -> ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a list of agents depending on this knowledge base document

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.getAgents('21m00Tcm4TlvDq8ikWAM', {
  dependentType: 'direct',
  pageSize: 30,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.knowledgeBase.GetAgentsDocumentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">getBulkAgents</a>({ ...params }) -> ElevenLabs.GetKnowledgeBaseDependentAgentsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a list of agents depending on any of the given knowledge base documents.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.getBulkAgents({
  dependentType: 'direct',
  pageSize: 30,
  cursor: 'cursor',
  documentIds: ['document_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.knowledgeBase.BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">getContent</a>(documentationId) -> string</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the entire content of a document from the knowledge base

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.getContent('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">getSourceFileUrl</a>(documentationId) -> ElevenLabs.KnowledgeBaseSourceFileUrlResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a signed URL to download the original source file of a file-type document from the knowledge base

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.getSourceFileUrl('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">move</a>(documentId, { ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Moves the entity from one folder to another.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.move('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">bulkMove</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Moves multiple entities from one folder to another.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.bulkMove({
  documentIds: ['document_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.documents.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client.ts">bulkDelete</a>({ ...params }) -> Record<string, ElevenLabs.BulkDeleteDocumentsResponseValue></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete multiple documents or folders from the knowledge base. Each id succeeds or fails independently.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.bulkDelete({
  documentIds: ['document_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Summaries

<details><summary><code>client.agents.knowledgeBase.documents.summaries.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/summaries/client/Client.ts">get</a>({ ...params }) -> Record<string, ElevenLabs.GetSummariesResponseValue></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets multiple knowledge base document summaries by their IDs.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.summaries.get({
  documentIds: ['document_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.knowledgeBase.documents.GetSummariesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SummariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Chunk

<details><summary><code>client.agents.knowledgeBase.documents.chunk.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/chunk/client/Client.ts">get</a>(documentationId, chunkId, { ...params }) -> ElevenLabs.KnowledgeBaseDocumentChunkResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get details about a specific documentation part used by RAG.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.chunk.get('21m00Tcm4TlvDq8ikWAM', '1', {
  embeddingModel: 'e5_mistral_7b_instruct',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**chunkId:** `string`— The id of a document RAG chunk from the knowledge base.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.knowledgeBase.documents.GetChunkRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChunkClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Chunks

<details><summary><code>client.agents.knowledgeBase.documents.chunks.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/chunks/client/Client.ts">list</a>(documentationId, { ...params }) -> ElevenLabs.KnowledgeBaseDocumentChunksResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all RAG chunks for a specific knowledge base document.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.documents.chunks.list('21m00Tcm4TlvDq8ikWAM', {
  embeddingModel: 'e5_mistral_7b_instruct',
  pageSize: 30,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.knowledgeBase.documents.ListChunksRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChunksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## CrawlJobs

<details><summary><code>client.agents.knowledgeBase.crawlJobs.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/crawlJobs/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ListCrawlJobsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a list of ongoing and recent crawl jobs for the user.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.crawlJobs.list({
  includeJobIds: ['include_job_ids'],
  pageSize: 30,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.knowledgeBase.ListCrawlJobsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CrawlJobsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.crawlJobs.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/crawlJobs/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreateCrawlJobResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a crawl job to crawl the given URL with specified depth and page limits.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.crawlJobs.create({
  url: 'url',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CrawlJobsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.crawlJobs.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/crawlJobs/client/Client.ts">get</a>(crawlJobId) -> ElevenLabs.GetCrawlJobResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get details about a specific crawl job including status and progress.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.crawlJobs.get('crawl_job_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**crawlJobId:** `string`— The id of the crawl job to retrieve

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CrawlJobsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.crawlJobs.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/crawlJobs/client/Client.ts">cancel</a>(crawlJobId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancel a crawl job and delete all associated documents and folders.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.crawlJobs.cancel('crawl_job_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**crawlJobId:** `string`— The id of the crawl job to retrieve

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CrawlJobsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Document

<details><summary><code>client.agents.knowledgeBase.document.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/document/client/Client.ts">updateFile</a>(documentationId, { ...params }) -> ElevenLabs.UpdateFileDocumentResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update the source file of a file document. The document name, content, and metadata are updated to reflect the new file. Any manual content edits will be overwritten.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.document.updateFile('21m00Tcm4TlvDq8ikWAM', {
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.document.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/document/client/Client.ts">refresh</a>(documentationId) -> ElevenLabs.RefreshDocumentResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Manually refresh a URL document by re-fetching its content from the source URL.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.document.refresh('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.knowledgeBase.document.<a href="/src/api/resources/agents/resources/knowledgeBase/resources/document/client/Client.ts">computeRagIndex</a>(documentationId, { ...params }) -> ElevenLabs.RagDocumentIndexResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

In case the document is not RAG indexed, it triggers rag indexing task, otherwise it just returns the current status.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.knowledgeBase.document.computeRagIndex('21m00Tcm4TlvDq8ikWAM', {
  model: 'e5_mistral_7b_instruct',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**documentationId:** `string`— The id of a document from the knowledge base. This is returned on document addition.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.RagIndexRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DocumentClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Subagents

<details><summary><code>client.agents.subagents.<a href="/src/api/resources/agents/resources/subagents/client/Client.ts">getDependents</a>(agentId, { ...params }) -> ElevenLabs.GetAgentSubagentDependentsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a list of agents that use this agent as a subagent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.subagents.getDependents('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  pageSize: 30,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetDependentsSubagentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubagentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Widget

<details><summary><code>client.agents.widget.<a href="/src/api/resources/agents/resources/widget/client/Client.ts">get</a>(agentId, { ...params }) -> ElevenLabs.GetAgentEmbedResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the widget configuration for an agent

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.widget.get('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  conversationSignature: 'conversation_signature',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetWidgetRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WidgetClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Avatar

<details><summary><code>client.agents.widget.avatar.<a href="/src/api/resources/agents/resources/widget/resources/avatar/client/Client.ts">create</a>(agentId, { ...params }) -> ElevenLabs.PostAgentAvatarResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sets the avatar for an agent displayed in the widget

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.widget.avatar.create('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  avatarFile: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyPostAgentAvatarV1ConvaiAgentsAgentIdAvatarPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AvatarClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Link

<details><summary><code>client.agents.link.<a href="/src/api/resources/agents/resources/link/client/Client.ts">get</a>(agentId) -> ElevenLabs.GetAgentLinkResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the current link used to share the agent with others

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.link.get('agent_3701k3ttaq12ewp8b7qv5rfyszkz');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LinkClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## HoldAudio

<details><summary><code>client.agents.holdAudio.<a href="/src/api/resources/agents/resources/holdAudio/client/Client.ts">create</a>(agentId, { ...params }) -> ElevenLabs.PostAgentHoldAudioResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sets the custom hold audio played on loop to callers waiting in the agent's concurrency wait queue. Replaces any previously uploaded clip.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.holdAudio.create('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  holdAudioFile: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HoldAudioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.holdAudio.<a href="/src/api/resources/agents/resources/holdAudio/client/Client.ts">delete</a>(agentId) -> ElevenLabs.DeleteAgentHoldAudioResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes the agent's custom hold audio; queued callers hear the default hold tone again.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.holdAudio.delete('agent_3701k3ttaq12ewp8b7qv5rfyszkz');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HoldAudioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## LlmUsage

<details><summary><code>client.agents.llmUsage.<a href="/src/api/resources/agents/resources/llmUsage/client/Client.ts">calculateForAgent</a>(agentId, { ...params }) -> ElevenLabs.LlmUsageCalculatorResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Calculates expected number of LLM tokens needed for the specified agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.llmUsage.calculateForAgent('agent_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.LlmUsageCalculatorRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LlmUsageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.llmUsage.<a href="/src/api/resources/agents/resources/llmUsage/client/Client.ts">calculate</a>({ ...params }) -> ElevenLabs.LlmUsageCalculatorResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of LLM models and the expected cost for using them based on the provided values.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.llmUsage.calculate({
  promptLength: 123,
  numberOfPages: 8,
  ragEnabled: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.LlmUsageCalculatorPublicRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LlmUsageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Tests

<details><summary><code>client.agents.tests.<a href="/src/api/resources/agents/resources/tests/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreateAgentTestResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new agent response test.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.create({
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateTestsRequestBody`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.<a href="/src/api/resources/agents/resources/tests/client/Client.ts">move</a>({ ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Moves multiple tests or folders from one folder to another.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.move({
  entityIds: ['entity_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.<a href="/src/api/resources/agents/resources/tests/client/Client.ts">get</a>(testId) -> ElevenLabs.GetTestsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets an agent response test by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.get('TeaqRRdTcIfIu2i7BYfT');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**testId:** `string`— The id of a chat response test. This is returned on test creation.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.<a href="/src/api/resources/agents/resources/tests/client/Client.ts">update</a>(testId, { ...params }) -> ElevenLabs.UpdateTestsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates an agent response test by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.update('TeaqRRdTcIfIu2i7BYfT', {
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**testId:** `string`— The id of a chat response test. This is returned on test creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateTestsRequestBody`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.<a href="/src/api/resources/agents/resources/tests/client/Client.ts">delete</a>(testId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes an agent response test by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.delete('TeaqRRdTcIfIu2i7BYfT');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**testId:** `string`— The id of a chat response test. This is returned on test creation.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.<a href="/src/api/resources/agents/resources/tests/client/Client.ts">summaries</a>({ ...params }) -> ElevenLabs.GetTestsSummariesByIdsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets agent response test summaries for the requested test IDs.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.summaries({
  testIds: ['test_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListTestsByIdsRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.<a href="/src/api/resources/agents/resources/tests/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetTestsPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists all agent response tests with pagination support and optional search filtering.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.list({
  cursor: 'cursor',
  pageSize: 30,
  search: 'search',
  parentFolderId: 'parent_folder_id',
  types: ['llm'],
  includeFolders: true,
  sortMode: 'default',
  sharingMode: 'all',
  createdByUserId: 'created_by_user_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListTestsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Folders

<details><summary><code>client.agents.tests.folders.<a href="/src/api/resources/agents/resources/tests/resources/folders/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreateAgentTestFolderResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a folder for organizing agent tests.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.folders.create({
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FoldersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.folders.<a href="/src/api/resources/agents/resources/tests/resources/folders/client/Client.ts">get</a>(folderId) -> ElevenLabs.GetAgentTestFolderResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets an agent test folder by ID, including its folder path.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.folders.get('tfld_7301khxdkycse5f88fzjdtrterzm');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**folderId:** `string`— The folder ID.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FoldersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.folders.<a href="/src/api/resources/agents/resources/tests/resources/folders/client/Client.ts">update</a>(folderId, { ...params }) -> ElevenLabs.GetAgentTestFolderResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates an agent test folder. Currently only supports updating the folder name.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.folders.update('tfld_7301khxdkycse5f88fzjdtrterzm', {
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**folderId:** `string`— The folder ID.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FoldersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.folders.<a href="/src/api/resources/agents/resources/tests/resources/folders/client/Client.ts">delete</a>(folderId, { ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes an agent test folder by ID. Use force=true to delete a non-empty folder and all its contents.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.folders.delete('tfld_7301khxdkycse5f88fzjdtrterzm', {
  force: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**folderId:** `string`— The folder ID.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.tests.DeleteFoldersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FoldersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Invocations

<details><summary><code>client.agents.tests.invocations.<a href="/src/api/resources/agents/resources/tests/resources/invocations/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetTestInvocationsPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists all test invocations with pagination support and optional search filtering.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.invocations.list({
  agentId: 'agent_id',
  branchId: 'branch_id',
  createdByUserId: 'created_by_user_id',
  testId: 'test_id',
  startTime: 9,
  endTime: 8,
  versionId: 'version_id',
  pageSize: 30,
  search: 'search',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.tests.ListInvocationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.invocations.<a href="/src/api/resources/agents/resources/tests/resources/invocations/client/Client.ts">get</a>(testInvocationId) -> ElevenLabs.GetTestSuiteInvocationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets a test invocation by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.invocations.get('test_invocation_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**testInvocationId:** `string`— The id of a test invocation. This is returned when tests are run.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.invocations.<a href="/src/api/resources/agents/resources/tests/resources/invocations/client/Client.ts">update</a>(testInvocationId, { ...params }) -> ElevenLabs.GetTestSuiteInvocationResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates the user-provided name of a test invocation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.invocations.update('test_invocation_id', {
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**testInvocationId:** `string`— The id of a test invocation. This is returned when tests are run.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateTestSuiteInvocationRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.invocations.<a href="/src/api/resources/agents/resources/tests/resources/invocations/client/Client.ts">cancel</a>(testInvocationId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancels all pending runs in a test invocation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.invocations.cancel('test_invocation_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**testInvocationId:** `string`— The id of a test invocation. This is returned when tests are run.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tests.invocations.<a href="/src/api/resources/agents/resources/tests/resources/invocations/client/Client.ts">resubmit</a>(testInvocationId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Resubmits specific test runs from a test invocation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tests.invocations.resubmit('test_invocation_id', {
  testRunIds: ['test_run_ids'],
  agentConfigOverride: {
    conversationConfig: {
      asr: {},
      turn: {
        softTimeoutConfig: {
          llmGeneratedMessagePromptOverride: 'llm_generated_message_prompt_override',
        },
      },
      tts: {},
      conversation: {},
      vad: {},
      agent: {
        prompt: {
          builtInTools: {
            transferToAgent: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            updateState: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            endCall: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            languageDetection: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            transferToNumber: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            skipTurn: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            playKeypadTouchTone: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
            voicemailDetection: {
              name: 'name',
              assignments: [
                {
                  dynamicVariable: 'dynamic_variable',
                  valuePath: 'value_path',
                },
              ],
              params: {},
            },
          },
          knowledgeBase: [
            {
              type: 'file',
              name: 'name',
              id: 'id',
            },
          ],
          rag: {
            maxVectorDistance: 0.5,
            maxDocumentsLength: 50000,
            maxRetrievedRagChunksCount: 5,
            numCandidates: 4886,
            queryRewritePromptOverride: 'query_rewrite_prompt_override',
          },
        },
      },
    },
    platformSettings: {
      evaluation: {
        criteria: [
          {
            id: 'id',
            name: 'name',
            conversationGoalPrompt: 'conversation_goal_prompt',
          },
        ],
      },
      widget: {},
      overrides: {},
      workspaceOverrides: {
        conversationInitiationClientDataWebhook: {
          url: 'url',
          requestHeaders: {
            request_headers: 'molli',
          },
        },
      },
      testing: {},
      auth: {},
      callLimits: {},
      privacy: {},
    },
    workflow: {},
  },
  agentId: 'agent_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**testInvocationId:** `string`— The id of a test invocation. This is returned when tests are run.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.ResubmitTestsRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Users

<details><summary><code>client.agents.users.<a href="/src/api/resources/agents/resources/users/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetConversationUsersPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get distinct users from conversations with pagination.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.users.list({
  agentId: 'agent_id',
  branchId: 'branch_id',
  callStartBeforeUnix: 8,
  callStartAfterUnix: 8,
  search: 'search',
  pageSize: 30,
  sortBy: 'last_contact_unix_secs',
  sortDirection: 'asc',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListUsersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Issues

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">list</a>(agentId, { ...params }) -> ElevenLabs.GetAgentIssuesPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List an agent's issues, ordered by most recently created first unless sorted by priority. These are issues about the agent's own performance on a conversation (to work on with Architect), not issues an agent opens for end users.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.list('agent_id', {
  pageSize: 100,
  conversationId: 'conversation_id',
  status: 'open',
  sources: ['qa'],
  priorities: ['low'],
  sortBy: 'created_at',
  ownerUserId: 'owner_user_id',
  assigneeUserId: 'assignee_user_id',
  label: 'label',
  mergedIntoIssueId: 'merged_into_issue_id',
  mergedIntoTicketId: 'merged_into_ticket_id',
  search: 'search',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListIssuesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">createManual</a>(agentId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Manually raise a follow-up issue against an agent, not tied to any conversation (for example a task like 'add the KB about X'). Without a title, one is derived from the comment. Requires viewer access to the agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.createManual('agent_id', {
  qaComment: 'qa_comment',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.CreateManualIssueRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">listForWorkspace</a>({ ...params }) -> ElevenLabs.GetAgentIssuesPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List agent issues across every agent in the workspace, ordered by most recently created first. Use this to build a workspace-wide view (for example, issues assigned to the caller). Supports the same filters, sorting and search as the per-agent endpoint. Issues for agents the caller cannot access are omitted.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.listForWorkspace({
  pageSize: 100,
  agentId: 'agent_id',
  conversationId: 'conversation_id',
  status: 'open',
  sources: ['qa'],
  priorities: ['low'],
  sortBy: 'created_at',
  ownerUserId: 'owner_user_id',
  assigneeUserId: 'assignee_user_id',
  label: 'label',
  mergedIntoIssueId: 'merged_into_issue_id',
  mergedIntoTicketId: 'merged_into_ticket_id',
  search: 'search',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListForWorkspaceIssuesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Raise an issue about an agent's performance on a conversation, to work on with Architect. Provide an overall comment and/or turn-level comments describing what went wrong.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.create({
  conversationId: 'conversation_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateAgentIssueRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">listAssignableUsers</a>(agentId) -> ElevenLabs.AssignableUserResponseModel[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

All non-service-account workspace members, each flagged with whether they currently have at least viewer access to the agent. Members without access are included (not filtered out) so the UI can offer them as an assignee and prompt to grant access first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.listAssignableUsers('agent_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">get</a>(issueId) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get an agent issue by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.get('issue_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**issueId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">update</a>(issueId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an agent issue's title, comment, status, priority, labels, and/or assignee. Requires viewer access to the issue's agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.update('issue_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**issueId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.PatchAgentIssueRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">delete</a>(issueId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an agent issue. Restricted to the issue creator or a workspace admin.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.delete('issue_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**issueId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">addComment</a>(issueId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Append a comment discussing how to resolve the agent issue. Requires viewer access to the issue's agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.addComment('issue_id', {
  comment: 'comment',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**issueId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AddIssueCommentRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">merge</a>(issueId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Merge other open issues of the same agent into this pending, in-progress, or resolved one. Their conversations move onto this issue, its priority is raised to the highest among them, and they are kept with status 'merged'. Requires viewer access to the issue's agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.merge('issue_id', {
  sourceIssueIds: ['source_issue_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**issueId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.MergeAgentIssuesRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.issues.<a href="/src/api/resources/agents/resources/issues/client/Client.ts">addTurnComment</a>(issueId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Append a turn-level comment to an agent issue. Requires viewer access to the issue's agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.issues.addTurnComment('issue_id', {
  turnIndex: 1,
  comment: 'comment',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**issueId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AddTurnCommentRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IssuesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## TriageTickets

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">list</a>(agentId, { ...params }) -> ElevenLabs.GetAgentIssuesPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List an agent's issues, ordered by most recently created first unless sorted by priority. These are issues about the agent's own performance on a conversation (to work on with Architect), not issues an agent opens for end users.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.list('agent_id', {
  pageSize: 100,
  conversationId: 'conversation_id',
  status: 'open',
  sources: ['qa'],
  priorities: ['low'],
  sortBy: 'created_at',
  ownerUserId: 'owner_user_id',
  assigneeUserId: 'assignee_user_id',
  label: 'label',
  mergedIntoIssueId: 'merged_into_issue_id',
  mergedIntoTicketId: 'merged_into_ticket_id',
  search: 'search',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListTriageTicketsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">createManual</a>(agentId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Manually raise a follow-up issue against an agent, not tied to any conversation (for example a task like 'add the KB about X'). Without a title, one is derived from the comment. Requires viewer access to the agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.createManual('agent_id', {
  qaComment: 'qa_comment',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.CreateManualIssueRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">listForWorkspace</a>({ ...params }) -> ElevenLabs.GetAgentIssuesPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List agent issues across every agent in the workspace, ordered by most recently created first. Use this to build a workspace-wide view (for example, issues assigned to the caller). Supports the same filters, sorting and search as the per-agent endpoint. Issues for agents the caller cannot access are omitted.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.listForWorkspace({
  pageSize: 100,
  agentId: 'agent_id',
  conversationId: 'conversation_id',
  status: 'open',
  sources: ['qa'],
  priorities: ['low'],
  sortBy: 'created_at',
  ownerUserId: 'owner_user_id',
  assigneeUserId: 'assignee_user_id',
  label: 'label',
  mergedIntoIssueId: 'merged_into_issue_id',
  mergedIntoTicketId: 'merged_into_ticket_id',
  search: 'search',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListForWorkspaceTriageTicketsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Raise an issue about an agent's performance on a conversation, to work on with Architect. Provide an overall comment and/or turn-level comments describing what went wrong.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.create({
  conversationId: 'conversation_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateAgentIssueRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">listAssignableUsers</a>(agentId) -> ElevenLabs.AssignableUserResponseModel[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

All non-service-account workspace members, each flagged with whether they currently have at least viewer access to the agent. Members without access are included (not filtered out) so the UI can offer them as an assignee and prompt to grant access first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.listAssignableUsers('agent_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">get</a>(agentqaTicketId) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get an agent issue by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.get('agentqa_ticket_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentqaTicketId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">update</a>(agentqaTicketId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an agent issue's title, comment, status, priority, labels, and/or assignee. Requires viewer access to the issue's agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.update('agentqa_ticket_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentqaTicketId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.PatchAgentIssueRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">delete</a>(agentqaTicketId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an agent issue. Restricted to the issue creator or a workspace admin.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.delete('agentqa_ticket_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentqaTicketId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">addComment</a>(agentqaTicketId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Append a comment discussing how to resolve the agent issue. Requires viewer access to the issue's agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.addComment('agentqa_ticket_id', {
  comment: 'comment',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentqaTicketId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AddIssueCommentRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">merge</a>(agentqaTicketId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Merge other open issues of the same agent into this pending, in-progress, or resolved one. Their conversations move onto this issue, its priority is raised to the highest among them, and they are kept with status 'merged'. Requires viewer access to the issue's agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.merge('agentqa_ticket_id', {
  sourceIssueIds: ['source_issue_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentqaTicketId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.MergeAgentIssuesRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.triageTickets.<a href="/src/api/resources/agents/resources/triageTickets/client/Client.ts">addTurnComment</a>(agentqaTicketId, { ...params }) -> ElevenLabs.AgentIssueResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Append a turn-level comment to an agent issue. Requires viewer access to the issue's agent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.triageTickets.addTurnComment('agentqa_ticket_id', {
  turnIndex: 1,
  comment: 'comment',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentqaTicketId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AddTurnCommentRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TriageTicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## PhoneNumbers

<details><summary><code>client.agents.phoneNumbers.<a href="/src/api/resources/agents/resources/phoneNumbers/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ListPhoneNumbersResponseItem[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve all Phone Numbers

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.phoneNumbers.list({
  provider: 'twilio',
  agentId: 'agent_id',
  branchId: 'branch_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListPhoneNumbersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.phoneNumbers.<a href="/src/api/resources/agents/resources/phoneNumbers/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreatePhoneNumberResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Import Phone Number from provider configuration (Twilio, Exotel, or SIP trunk)

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.phoneNumbers.create({
  phoneNumber: 'phone_number',
  label: 'label',
  sid: 'sid',
  token: 'token',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreatePhoneNumbersRequestBody`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.phoneNumbers.<a href="/src/api/resources/agents/resources/phoneNumbers/client/Client.ts">get</a>(phoneNumberId) -> ElevenLabs.GetPhoneNumbersResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve Phone Number details by ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.phoneNumbers.get('TeaqRRdTcIfIu2i7BYfT');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneNumberId:** `string`— The phone number ID. This is returned when a phone number is imported.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.phoneNumbers.<a href="/src/api/resources/agents/resources/phoneNumbers/client/Client.ts">update</a>(phoneNumberId, { ...params }) -> ElevenLabs.UpdatePhoneNumbersResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update assigned agent of a phone number

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.phoneNumbers.update('TeaqRRdTcIfIu2i7BYfT');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneNumberId:** `string`— The phone number ID. This is returned when a phone number is imported.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdatePhoneNumberRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.phoneNumbers.<a href="/src/api/resources/agents/resources/phoneNumbers/client/Client.ts">delete</a>(phoneNumberId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete Phone Number by ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.phoneNumbers.delete('TeaqRRdTcIfIu2i7BYfT');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneNumberId:** `string`— The phone number ID. This is returned when a phone number is imported.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.phoneNumbers.<a href="/src/api/resources/agents/resources/phoneNumbers/client/Client.ts">listV2</a>({ ...params }) -> ElevenLabs.GetPhoneNumbersPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve a page of Phone Numbers

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.phoneNumbers.listV2({
  pageSize: 100,
  search: 'search',
  label: 'label',
  phoneNumber: 'phone_number',
  provider: 'twilio',
  supportsOutbound: true,
  agentId: 'agent_id',
  branchId: 'branch_id',
  sortBy: 'label',
  sortDirection: 'asc',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListV2PhoneNumbersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.phoneNumbers.<a href="/src/api/resources/agents/resources/phoneNumbers/client/Client.ts">getSipMessages</a>(phoneNumberId, { ...params }) -> ElevenLabs.GetSipLogMessagesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get SIP messages for a phone number

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.phoneNumbers.getSipMessages('TeaqRRdTcIfIu2i7BYfT', {
  pageSize: 20,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneNumberId:** `string`— The phone number ID. This is returned when a phone number is imported.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetSipMessagesPhoneNumbersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Llm

<details><summary><code>client.agents.llm.<a href="/src/api/resources/agents/resources/llm/client/Client.ts">list</a>() -> ElevenLabs.LlmListResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of available LLM models that can be used with agents, including their capabilities and any deprecation status. The response is filtered based on the data residency of the deployment and any compliance requirements (e.g. HIPAA) of the workspace subscription.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.llm.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `LlmClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## LiveCount

<details><summary><code>client.agents.analytics.liveCount.<a href="/src/api/resources/agents/resources/analytics/resources/liveCount/client/Client.ts">get</a>({ ...params }) -> ElevenLabs.GetLiveCountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the live count of the ongoing conversations.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analytics.liveCount.get({
  agentId: 'agent_id',
  agentIds: ['agent_ids'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.analytics.GetLiveCountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LiveCountClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Tools

<details><summary><code>client.agents.tools.<a href="/src/api/resources/agents/resources/tools/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ToolsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all available tools in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tools.list({
  search: 'search',
  pageSize: 21,
  showOnlyOwnedDocuments: true,
  createdByUserId: 'created_by_user_id',
  types: ['webhook'],
  sortDirection: 'asc',
  sortBy: 'name',
  usedByAgentId: 'used_by_agent_id',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListToolsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tools.<a href="/src/api/resources/agents/resources/tools/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ToolResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add a new tool to the available tools in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tools.create({
  toolConfig: {
    name: 'name',
    description: 'description',
    assignments: [
      {
        dynamicVariable: 'dynamic_variable',
        valuePath: 'value_path',
      },
    ],
    dynamicVariables: {},
    apiSchema: {
      url: 'url',
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ToolRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tools.<a href="/src/api/resources/agents/resources/tools/client/Client.ts">get</a>(toolId, { ...params }) -> ElevenLabs.ToolResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get tool that is available in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tools.get('tool_id', {
  environment: 'production',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**toolId:** `string`— ID of the requested tool.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetToolsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tools.<a href="/src/api/resources/agents/resources/tools/client/Client.ts">update</a>(toolId, { ...params }) -> ElevenLabs.ToolResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update tool that is available in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tools.update('tool_id', {
  toolConfig: {
    name: 'name',
    description: 'description',
    assignments: [
      {
        dynamicVariable: 'dynamic_variable',
        valuePath: 'value_path',
      },
    ],
    dynamicVariables: {},
    apiSchema: {
      url: 'url',
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**toolId:** `string`— ID of the requested tool.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.ToolRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tools.<a href="/src/api/resources/agents/resources/tools/client/Client.ts">delete</a>(toolId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete tool from the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tools.delete('tool_id', {
  force: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**toolId:** `string`— ID of the requested tool.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.DeleteToolsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.tools.<a href="/src/api/resources/agents/resources/tools/client/Client.ts">getDependentAgents</a>(toolId, { ...params }) -> ElevenLabs.GetToolDependentAgentsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a list of agents depending on this tool

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tools.getDependentAgents('tool_id', {
  cursor: 'cursor',
  pageSize: 30,
  includeBranches: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**toolId:** `string`— ID of the requested tool.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetDependentAgentsToolsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Executions

<details><summary><code>client.agents.tools.executions.<a href="/src/api/resources/agents/resources/tools/resources/executions/client/Client.ts">get</a>(toolId, { ...params }) -> ElevenLabs.GetToolExecutionsPageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get paginated list of tool executions for a specific tool.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.tools.executions.get('tool_id', {
  cursor: 'cursor',
  pageSize: 30,
  isError: true,
  agentId: 'agent_id',
  branchId: 'branch_id',
  startTime: 5.32,
  endTime: 7.21,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**toolId:** `string`— ID of the requested tool.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.tools.GetExecutionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ExecutionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## McpServers

<details><summary><code>client.agents.mcpServers.<a href="/src/api/resources/agents/resources/mcpServers/client/Client.ts">list</a>() -> ElevenLabs.McpServersResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve all MCP server configurations available in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `McpServersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mcpServers.<a href="/src/api/resources/agents/resources/mcpServers/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.McpServerResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new MCP server configuration in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.create({
  config: {
    url: 'sit aliqui',
    name: 'name',
    toolConfigOverrides: [
      {
        toolName: 'tool_name',
        assignments: [
          {
            dynamicVariable: 'dynamic_variable',
            valuePath: 'value_path',
          },
        ],
      },
    ],
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.McpServerRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `McpServersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mcpServers.<a href="/src/api/resources/agents/resources/mcpServers/client/Client.ts">get</a>(mcpServerId) -> ElevenLabs.McpServerResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve a specific MCP server configuration from the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.get('mcp_server_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `McpServersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mcpServers.<a href="/src/api/resources/agents/resources/mcpServers/client/Client.ts">update</a>(mcpServerId, { ...params }) -> ElevenLabs.McpServerResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update the configuration settings for an MCP server.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.update('mcp_server_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.McpServerConfigUpdateRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `McpServersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mcpServers.<a href="/src/api/resources/agents/resources/mcpServers/client/Client.ts">delete</a>(mcpServerId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a specific MCP server configuration from the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.delete('mcp_server_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `McpServersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Tools

<details><summary><code>client.agents.mcpServers.tools.<a href="/src/api/resources/agents/resources/mcpServers/resources/tools/client/Client.ts">list</a>(mcpServerId, { ...params }) -> ElevenLabs.ListMcpToolsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve all tools available for a specific MCP server configuration.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.tools.list('mcp_server_id', {
  environment: 'production',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.mcpServers.ListToolsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## ToolApprovals

<details><summary><code>client.agents.mcpServers.toolApprovals.<a href="/src/api/resources/agents/resources/mcpServers/resources/toolApprovals/client/Client.ts">create</a>(mcpServerId, { ...params }) -> ElevenLabs.McpServerResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add approval for a specific MCP tool when using per-tool approval mode.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.toolApprovals.create('mcp_server_id', {
  toolName: 'tool_name',
  toolDescription: 'tool_description',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.McpToolAddApprovalRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolApprovalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mcpServers.toolApprovals.<a href="/src/api/resources/agents/resources/mcpServers/resources/toolApprovals/client/Client.ts">delete</a>(mcpServerId, toolName) -> ElevenLabs.McpServerResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove approval for a specific MCP tool when using per-tool approval mode.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.toolApprovals.delete('mcp_server_id', 'tool_name');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**toolName:** `string`— Name of the MCP tool to remove approval for.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolApprovalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## ToolConfigs

<details><summary><code>client.agents.mcpServers.toolConfigs.<a href="/src/api/resources/agents/resources/mcpServers/resources/toolConfigs/client/Client.ts">create</a>(mcpServerId, { ...params }) -> ElevenLabs.McpServerResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create configuration overrides for a specific MCP tool.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.toolConfigs.create('mcp_server_id', {
  environment: 'production',
  assignments: [
    {
      dynamicVariable: 'dynamic_variable',
      valuePath: 'value_path',
    },
  ],
  toolName: 'tool_name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.mcpServers.McpToolConfigOverrideCreateRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolConfigsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mcpServers.toolConfigs.<a href="/src/api/resources/agents/resources/mcpServers/resources/toolConfigs/client/Client.ts">get</a>(mcpServerId, toolName) -> ElevenLabs.McpToolConfigOverrideOutput</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve configuration overrides for a specific MCP tool.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.toolConfigs.get('mcp_server_id', 'tool_name');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**toolName:** `string`— Name of the MCP tool to retrieve config overrides for.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolConfigsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mcpServers.toolConfigs.<a href="/src/api/resources/agents/resources/mcpServers/resources/toolConfigs/client/Client.ts">update</a>(mcpServerId, toolName, { ...params }) -> ElevenLabs.McpServerResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update configuration overrides for a specific MCP tool.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.toolConfigs.update('mcp_server_id', 'tool_name', {
  environment: 'production',
  assignments: [
    {
      dynamicVariable: 'dynamic_variable',
      valuePath: 'value_path',
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**toolName:** `string`— Name of the MCP tool to update config overrides for.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.mcpServers.McpToolConfigOverrideUpdateRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolConfigsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mcpServers.toolConfigs.<a href="/src/api/resources/agents/resources/mcpServers/resources/toolConfigs/client/Client.ts">delete</a>(mcpServerId, toolName) -> ElevenLabs.McpServerResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove configuration overrides for a specific MCP tool.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mcpServers.toolConfigs.delete('mcp_server_id', 'tool_name');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**mcpServerId:** `string`— ID of the MCP Server.

</dd>
</dl>

<dl>
<dd>

**toolName:** `string`— Name of the MCP tool to remove config overrides for.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ToolConfigsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## AnalysisItems

<details><summary><code>client.agents.analysisItems.<a href="/src/api/resources/agents/resources/analysisItems/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.AnalysisItemsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List analysis items available in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.list({
  search: 'search',
  pageSize: 7,
  kind: 'evaluation',
  analysisItemIds: ['analysis_item_ids'],
  createdByUserId: 'created_by_user_id',
  sortDirection: 'asc',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListAnalysisItemsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.analysisItems.<a href="/src/api/resources/agents/resources/analysisItems/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AnalysisItemResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new analysis item (evaluation criterion or data collection) in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.create({
  name: 'name',
  conversationGoalPrompt: 'conversation_goal_prompt',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateAnalysisItemsRequestBody`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.analysisItems.<a href="/src/api/resources/agents/resources/analysisItems/client/Client.ts">updateAttachments</a>(analysisItemId, { ...params }) -> ElevenLabs.UpdateAnalysisItemAttachmentsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Attach or detach one analysis item on multiple agent branches.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.updateAttachments('analysis_item_id', {
  source: 'user',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**analysisItemId:** `string`— ID of the requested analysis item.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateAnalysisItemAttachmentsRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.analysisItems.<a href="/src/api/resources/agents/resources/analysisItems/client/Client.ts">get</a>(analysisItemId) -> ElevenLabs.AnalysisItemResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get an analysis item available in the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.get('analysis_item_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**analysisItemId:** `string`— ID of the requested analysis item.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.analysisItems.<a href="/src/api/resources/agents/resources/analysisItems/client/Client.ts">update</a>(analysisItemId, { ...params }) -> ElevenLabs.AnalysisItemResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an analysis item. Publishes a new version when the content changes.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.update('analysis_item_id', {
  name: 'name',
  conversationGoalPrompt: 'conversation_goal_prompt',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**analysisItemId:** `string`— ID of the requested analysis item.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateAnalysisItemsRequestBody`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.analysisItems.<a href="/src/api/resources/agents/resources/analysisItems/client/Client.ts">delete</a>(analysisItemId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an analysis item and all of its versions from the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.delete('analysis_item_id', {
  force: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**analysisItemId:** `string`— ID of the requested analysis item.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.DeleteAnalysisItemsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.analysisItems.<a href="/src/api/resources/agents/resources/analysisItems/client/Client.ts">listVersions</a>(analysisItemId, { ...params }) -> ElevenLabs.AnalysisItemVersionsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the published versions of an analysis item, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.listVersions('analysis_item_id', {
  pageSize: 30,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**analysisItemId:** `string`— ID of the requested analysis item.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListVersionsAnalysisItemsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.analysisItems.<a href="/src/api/resources/agents/resources/analysisItems/client/Client.ts">copy</a>(analysisItemId) -> ElevenLabs.AnalysisItemResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new analysis item from this item's current definition.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.copy('analysis_item_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**analysisItemId:** `string`— ID of the requested analysis item.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AnalysisItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## DependentAgents

<details><summary><code>client.agents.analysisItems.dependentAgents.<a href="/src/api/resources/agents/resources/analysisItems/resources/dependentAgents/client/Client.ts">get</a>(analysisItemId, { ...params }) -> ElevenLabs.GetAnalysisItemDependentAgentsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a list of agents (and branches) that reference this analysis item.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.analysisItems.dependentAgents.get('analysis_item_id', {
  pageSize: 30,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**analysisItemId:** `string`— ID of the requested analysis item.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.analysisItems.GetDependentAgentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DependentAgentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Secrets

<details><summary><code>client.agents.secrets.<a href="/src/api/resources/agents/resources/secrets/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetWorkspaceSecretsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all workspace secrets for the user

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.secrets.list({
  pageSize: 64,
  dependencyLimit: 5,
  search: 'search',
  includeDependencies: true,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListSecretsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SecretsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.secrets.<a href="/src/api/resources/agents/resources/secrets/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.PostWorkspaceSecretResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new secret for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.secrets.create({
  type: 'new',
  name: 'name',
  value: 'value',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.PostWorkspaceSecretRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SecretsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.secrets.<a href="/src/api/resources/agents/resources/secrets/client/Client.ts">get</a>(secretId) -> ElevenLabs.ConvAiWorkspaceStoredSecretConfig</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a workspace secret by ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.secrets.get('secret_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**secretId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SecretsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.secrets.<a href="/src/api/resources/agents/resources/secrets/client/Client.ts">update</a>(secretId, { ...params }) -> ElevenLabs.PostWorkspaceSecretResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an existing secret for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.secrets.update('secret_id', {
  type: 'update',
  name: 'name',
  value: 'value',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**secretId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.PatchWorkspaceSecretRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SecretsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.secrets.<a href="/src/api/resources/agents/resources/secrets/client/Client.ts">delete</a>(secretId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a workspace secret if it's not in use

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.secrets.delete('secret_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**secretId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SecretsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.secrets.<a href="/src/api/resources/agents/resources/secrets/client/Client.ts">getDependencies</a>(secretId, resourceType, { ...params }) -> ElevenLabs.GetSecretDependenciesResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get paginated list of resources that depend on a specific secret, filtered by resource type.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.secrets.getDependencies('secret_id', 'tools', {
  pageSize: 20,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**secretId:** `string`

</dd>
</dl>

<dl>
<dd>

**resourceType:** `ElevenLabs.SecretDependencyResourceType`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetDependenciesSecretsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SecretsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## BatchCalls

<details><summary><code>client.agents.batchCalls.<a href="/src/api/resources/agents/resources/batchCalls/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.BatchCallResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Submit a batch call request to schedule calls for multiple recipients.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.batchCalls.create({
  callName: 'call_name',
  agentId: 'agent_id',
  recipients: [
    {
      conversationInitiationClientData: {
        conversationConfigOverride: {
          asr: {},
          turn: {
            softTimeoutConfig: {},
          },
          tts: {},
          conversation: {},
          agent: {
            prompt: {
              knowledgeBase: [
                {
                  type: 'file',
                  name: 'name',
                  id: 'id',
                },
              ],
            },
          },
        },
      },
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BatchCallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.batchCalls.<a href="/src/api/resources/agents/resources/batchCalls/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.WorkspaceBatchCallsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all batch calls for the current workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.batchCalls.list({
  limit: 100,
  lastDoc: 'last_doc',
  agentId: 'agent_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListBatchCallsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BatchCallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.batchCalls.<a href="/src/api/resources/agents/resources/batchCalls/client/Client.ts">get</a>(batchId) -> ElevenLabs.BatchCallDetailedResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get detailed information about a batch call including all recipients.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.batchCalls.get('batch_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**batchId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BatchCallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.batchCalls.<a href="/src/api/resources/agents/resources/batchCalls/client/Client.ts">delete</a>(batchId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Permanently delete a batch call and all recipient records. Conversations remain in history.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.batchCalls.delete('batch_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**batchId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BatchCallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.batchCalls.<a href="/src/api/resources/agents/resources/batchCalls/client/Client.ts">cancel</a>(batchId) -> ElevenLabs.BatchCallResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancel a running batch call and set all recipients to cancelled status.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.batchCalls.cancel('batch_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**batchId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BatchCallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.batchCalls.<a href="/src/api/resources/agents/resources/batchCalls/client/Client.ts">retry</a>(batchId) -> ElevenLabs.BatchCallResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retry a batch call, calling failed and no-response recipients again.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.batchCalls.retry('batch_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**batchId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BatchCallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.batchCalls.<a href="/src/api/resources/agents/resources/batchCalls/client/Client.ts">export</a>(batchId, { ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Download all recipients and conversation results for a batch call as CSV, including calls that are still in progress.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.batchCalls.export('batch_id', {
  limit: 5,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**batchId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.ExportBatchCallsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BatchCallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## SipTrunk

<details><summary><code>client.agents.sipTrunk.<a href="/src/api/resources/agents/resources/sipTrunk/client/Client.ts">outboundCall</a>({ ...params }) -> ElevenLabs.SipTrunkOutboundCallResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Handle an outbound call via SIP trunk

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.sipTrunk.outboundCall({
  agentId: 'agent_id',
  agentPhoneNumberId: 'agent_phone_number_id',
  toNumber: 'to_number',
  conversationInitiationClientData: {
    conversationConfigOverride: {
      asr: {},
      turn: {
        softTimeoutConfig: {},
      },
      tts: {},
      conversation: {},
      agent: {
        prompt: {
          knowledgeBase: [
            {
              type: 'file',
              name: 'name',
              id: 'id',
            },
          ],
        },
      },
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SipTrunkClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## WhatsappAccounts

<details><summary><code>client.agents.whatsappAccounts.<a href="/src/api/resources/agents/resources/whatsappAccounts/client/Client.ts">get</a>(phoneNumberId) -> ElevenLabs.GetWhatsAppAccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a WhatsApp account

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.whatsappAccounts.get('phone_number_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneNumberId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WhatsappAccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.whatsappAccounts.<a href="/src/api/resources/agents/resources/whatsappAccounts/client/Client.ts">update</a>(phoneNumberId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a WhatsApp account

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.whatsappAccounts.update('phone_number_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneNumberId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateWhatsAppAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WhatsappAccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.whatsappAccounts.<a href="/src/api/resources/agents/resources/whatsappAccounts/client/Client.ts">delete</a>(phoneNumberId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a WhatsApp account

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.whatsappAccounts.delete('phone_number_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneNumberId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WhatsappAccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.whatsappAccounts.<a href="/src/api/resources/agents/resources/whatsappAccounts/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ListWhatsAppAccountsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List all WhatsApp accounts

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.whatsappAccounts.list({
  agentId: 'agent_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListWhatsappAccountsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WhatsappAccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Branches

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">list</a>(agentId, { ...params }) -> ElevenLabs.ListResponseAgentBranchSummary</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of branches an agent has

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.list('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  includeArchived: true,
  limit: 100,
  page: 1,
  includeCommitStatus: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListBranchesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">create</a>(agentId, { ...params }) -> ElevenLabs.CreateAgentBranchResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new branch from a given version of any branch

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.create('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  parentVersionId: 'parent_version_id',
  name: 'name',
  description: 'description',
  workflow: {},
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">get</a>(agentId, branchId) -> ElevenLabs.AgentBranchResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get information about a single agent branch

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.get(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Unique identifier for the branch.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">update</a>(agentId, branchId, { ...params }) -> ElevenLabs.AgentBranchResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update agent branch properties such as name, description, archiving status, protection level, auto-rebase, and the branch it is kept in sync with

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.update(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Unique identifier for the branch.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">previewMerge</a>(agentId, sourceBranchId, { ...params }) -> ElevenLabs.MergePreviewResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the result of merging the source branch into the target branch without performing the merge. When `conflicts` is not empty, the merge itself is rejected unless `conflict_resolutions` settles every conflict or `force` is set; until then the returned configuration shows one side of each conflict only as a placeholder.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.previewMerge(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
  {
    targetBranchId: 'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
    force: true,
    includeProcedureGeneratedWorkflowElements: true,
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**sourceBranchId:** `string`— Unique identifier for the source branch to merge from.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.PreviewMergeBranchesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">merge</a>(agentId, sourceBranchId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Merge a branch into a target branch. If both branches changed the same field, the merge returns 409 unless `conflict_resolutions` settles every conflict the merge preview reports, or `force` is set.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.merge(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
  {
    targetBranchId: 'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
    conflictResolutions: [
      {
        conflictId: 'conversation_config:agent.first_message',
        choice: 'source',
      },
    ],
    sourceTipId: 'source_tip_id',
    targetTipId: 'target_tip_id',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**sourceBranchId:** `string`— Unique identifier for the source branch to merge from.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.BodyMergeABranchIntoATargetBranchV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">previewRebase</a>(agentId, branchId, { ...params }) -> ElevenLabs.MergePreviewResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the result of pulling changes from a source branch (defaults to main) into the given branch without performing it. When `conflicts` is not empty, the rebase itself is rejected unless `conflict_resolutions` settles every conflict; until then the returned configuration keeps the given branch's side of each conflict.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.previewRebase(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
  {
    sourceBranchId: 'source_branch_id',
    includeProcedureGeneratedWorkflowElements: true,
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Unique identifier for the source branch to merge from.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.PreviewRebaseBranchesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">rebase</a>(agentId, branchId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pull changes from a source branch (defaults to main) into this branch as a new version. If both branches changed the same field, the rebase returns 409 unless `conflict_resolutions` settles every conflict the rebase preview reports. Callers with only propose access can pull into their own branch from its parent branch (their default source).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.rebase(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
  {
    sourceBranchId: 'source_branch_id',
    conflictResolutions: [
      {
        conflictId: 'conversation_config:agent.first_message',
        choice: 'source',
      },
    ],
    branchTipId: 'branch_tip_id',
    sourceTipId: 'source_tip_id',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Unique identifier for the source branch to merge from.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.BodyRebaseABranchOntoMainV1ConvaiAgentsAgentIdBranchesBranchIdRebasePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.branches.<a href="/src/api/resources/agents/resources/branches/client/Client.ts">revert</a>(agentId, branchId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Commit a new version on the branch with the content of an earlier version of the agent. The request fails with 409 if the branch tip is no longer `expected_tip_version_id`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.branches.revert(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
  {
    versionId: 'agtvrsn_0901k4aafjxxfxt93gd841r7tv5t',
    expectedTipVersionId: 'agtvrsn_0901k4aafjxxfxt93gd841r7tv5t',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Unique identifier for the branch.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyRevertABranchToAVersionV1ConvaiAgentsAgentIdBranchesBranchIdRevertPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BranchesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Versions

<details><summary><code>client.agents.versions.<a href="/src/api/resources/agents/resources/versions/client/Client.ts">get</a>(agentId, versionId) -> ElevenLabs.AgentVersionMetadata</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get metadata for a specific agent version

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.versions.get(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtvrsn_0901k4aafjxxfxt93gd841r7tv5t',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**versionId:** `string`— Unique identifier for the version.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VersionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Deployments

<details><summary><code>client.agents.deployments.<a href="/src/api/resources/agents/resources/deployments/client/Client.ts">list</a>(agentId, { ...params }) -> ElevenLabs.ListResponseAgentDeploymentHistoryItem</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the traffic split history of an agent, newest first

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.deployments.list('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  page: 1,
  pageSize: 30,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListDeploymentsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DeploymentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.deployments.<a href="/src/api/resources/agents/resources/deployments/client/Client.ts">create</a>(agentId, { ...params }) -> ElevenLabs.AgentDeploymentResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new deployment for an agent

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.deployments.create('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  deploymentRequest: {
    requests: [
      {
        branchId: 'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
        deploymentStrategy: {
          trafficPercentage: 0.5,
        },
      },
    ],
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DeploymentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Drafts

<details><summary><code>client.agents.drafts.<a href="/src/api/resources/agents/resources/drafts/client/Client.ts">create</a>(agentId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new draft for an agent

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.drafts.create('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  branchId: 'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
  conversationConfig: {
    conversation_config: [],
  },
  platformSettings: {
    platform_settings: [],
  },
  workflow: {},
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.BodyCreateAgentDraftV1ConvaiAgentsAgentIdDraftsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DraftsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.drafts.<a href="/src/api/resources/agents/resources/drafts/client/Client.ts">delete</a>(agentId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a draft for an agent

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.drafts.delete('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  branchId: 'agtbrch_8901k4t9z5defmb8vh3e9361y7nj',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.DeleteDraftsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DraftsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Procedures

<details><summary><code>client.agents.procedures.<a href="/src/api/resources/agents/resources/procedures/client/Client.ts">list</a>(agentId, branchId, { ...params }) -> ElevenLabs.ListProceduresResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the procedures attached to this agent branch. By default, unpublished drafts take precedence over the latest committed version. Pass agent_version_id to list a published snapshot instead. has_draft is true when a procedure has unpublished draft changes on this branch. Procedure content is not included; use Get Procedure to read a procedure's body.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.list(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
  {
    agentVersionId: 'agent_version_id',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListProceduresRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.procedures.<a href="/src/api/resources/agents/resources/procedures/client/Client.ts">create</a>(agentId, branchId, { ...params }) -> ElevenLabs.CreateProcedureResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new procedure for the agent on a branch.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.create(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.CreateProcedureRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.procedures.<a href="/src/api/resources/agents/resources/procedures/client/Client.ts">compile</a>(agentId, branchId) -> ElevenLabs.CompileProceduresResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Legacy. Do not use. Saving an agent draft (`POST /v1/convai/agents/{agent_id}/drafts`) and publishing an agent (`PATCH /v1/convai/agents/{agent_id}`) compile structured procedures into workflow nodes and edges, save the compiled workflow with the draft or version, and return validation errors, so a separate compile call is no longer needed. This endpoint remains available for the time being so existing callers do not break, as a dry-run that compiles the current procedure drafts into a workflow without persisting anything. It will eventually be deprecated.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.compile(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.procedures.<a href="/src/api/resources/agents/resources/procedures/client/Client.ts">get</a>(agentId, branchId, procedureId, { ...params }) -> ElevenLabs.ProcedureAtVersionResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve a procedure at a specific version or the current branch HEAD.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.get(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
  'agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3',
  {
    versionId: 'version_id',
    agentVersionId: 'agent_version_id',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**procedureId:** `string`— The procedure ID

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.GetProceduresRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.procedures.<a href="/src/api/resources/agents/resources/procedures/client/Client.ts">remove</a>(agentId, branchId, procedureId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove a procedure from the agent's draft working set. Removing a folder cascades to its entire subtree. Rejected if a procedure that stays on the branch still references a removed one.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.remove(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
  'agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**procedureId:** `string`— The procedure ID

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.procedures.<a href="/src/api/resources/agents/resources/procedures/client/Client.ts">updateVisibility</a>(agentId, branchId, procedureId, { ...params }) -> ElevenLabs.ProcedureDraftResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update or clear the visibility of a procedure draft. This is the condition that controls if a procedure is visible to the agent in its procedure menu.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.updateVisibility(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
  'agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3',
  {
    visibility: {
      expression: {
        value: 'value',
      },
    },
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**procedureId:** `string`— The procedure ID

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateProcedureVisibilityRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Drafts

<details><summary><code>client.agents.procedures.drafts.<a href="/src/api/resources/agents/resources/procedures/resources/drafts/client/Client.ts">get</a>(agentId, branchId, procedureId) -> ElevenLabs.ProcedureDraftResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get user's draft for a procedure

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.drafts.get(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
  'agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**procedureId:** `string`— The procedure ID

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DraftsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.procedures.drafts.<a href="/src/api/resources/agents/resources/procedures/resources/drafts/client/Client.ts">update</a>(agentId, branchId, procedureId, { ...params }) -> ElevenLabs.ProcedureDraftResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create or update user's draft for a procedure

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.drafts.update(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
  'agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3',
  {
    name: 'name',
    content: 'content',
    type: 'free_form',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**procedureId:** `string`— The procedure ID

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateProcedureDraftRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DraftsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.procedures.drafts.<a href="/src/api/resources/agents/resources/procedures/resources/drafts/client/Client.ts">delete</a>(agentId, branchId, procedureId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete user's draft for a procedure, resetting to the committed version

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.procedures.drafts.delete(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtbranch_0901k4aafjxxfxt93gd841r7tv5t',
  'agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— Agent ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**branchId:** `string`— Branch ID to get the procedure draft from

</dd>
</dl>

<dl>
<dd>

**procedureId:** `string`— The procedure ID

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DraftsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## MergeProposals

<details><summary><code>client.agents.mergeProposals.<a href="/src/api/resources/agents/resources/mergeProposals/client/Client.ts">list</a>(agentId, { ...params }) -> ElevenLabs.PaginatedResultAgentMergeProposalResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the proposals for an agent, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mergeProposals.list('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  status: 'open',
  sourceBranchId: 'source_branch_id',
  targetBranchId: 'target_branch_id',
  search: 'search',
  pageSize: 100,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListMergeProposalsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MergeProposalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mergeProposals.<a href="/src/api/resources/agents/resources/mergeProposals/client/Client.ts">create</a>(agentId, { ...params }) -> ElevenLabs.CreateAgentMergeProposalResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a request to merge a source branch into a target branch. Callers with only propose access can open a proposal from a branch they own into its parent. Merging requires write access to the target branch.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mergeProposals.create('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  sourceBranchId: 'source_branch_id',
  targetBranchId: 'target_branch_id',
  title: 'title',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MergeProposalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mergeProposals.<a href="/src/api/resources/agents/resources/mergeProposals/client/Client.ts">get</a>(agentId, mergeProposalId) -> ElevenLabs.AgentMergeProposalResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a single merge_proposal.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mergeProposals.get(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtmprop_8901k4t9z5defmb8vh3e9361y7nj',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**mergeProposalId:** `string`— Unique identifier for the merge_proposal.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MergeProposalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mergeProposals.<a href="/src/api/resources/agents/resources/mergeProposals/client/Client.ts">update</a>(agentId, mergeProposalId, { ...params }) -> ElevenLabs.AgentMergeProposalResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Edit an open merge_proposal's title or description, or close it. The author closing it is recorded as withdrawn; anyone else as rejected.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mergeProposals.update(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtmprop_8901k4t9z5defmb8vh3e9361y7nj',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**mergeProposalId:** `string`— Unique identifier for the merge_proposal.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MergeProposalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mergeProposals.<a href="/src/api/resources/agents/resources/mergeProposals/client/Client.ts">submitReview</a>(agentId, mergeProposalId, { ...params }) -> ElevenLabs.AgentMergeProposalResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Approve a merge_proposal or request changes on it. A user's latest review replaces their previous one. Non-admins need an approval from another user before the merge is allowed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mergeProposals.submitReview(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtmprop_8901k4t9z5defmb8vh3e9361y7nj',
  {
    state: 'approved',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**mergeProposalId:** `string`— Unique identifier for the merge_proposal.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyReviewAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviewsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MergeProposalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mergeProposals.<a href="/src/api/resources/agents/resources/mergeProposals/client/Client.ts">addComment</a>(agentId, mergeProposalId, { ...params }) -> ElevenLabs.AgentMergeProposalResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Leave a comment on a merge_proposal without recording a review verdict. Unlike reviews, comments accumulate and can still be added once the merge_proposal is merged or closed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mergeProposals.addComment(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtmprop_8901k4t9z5defmb8vh3e9361y7nj',
  {
    body: 'body',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**mergeProposalId:** `string`— Unique identifier for the merge_proposal.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyCommentOnAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdCommentsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MergeProposalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.mergeProposals.<a href="/src/api/resources/agents/resources/mergeProposals/client/Client.ts">merge</a>(agentId, mergeProposalId, { ...params }) -> ElevenLabs.AgentMergeProposalResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Execute the merge. The caller must have write access to the target branch (admins only, for a protected branch), so this is where a reviewer approves and merges a request opened by someone who could not.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.mergeProposals.merge(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'agtmprop_8901k4t9z5defmb8vh3e9361y7nj',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent. This is returned on agent creation.

</dd>
</dl>

<dl>
<dd>

**mergeProposalId:** `string`— Unique identifier for the merge_proposal.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyMergeAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMergePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MergeProposalsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## OutboundCampaigns

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.CampaignPageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the workspace's outbound campaigns, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.list({
  pageSize: 100,
  status: ['draft'],
  agentId: 'agent_id',
  channel: 'phone',
  mode: 'voice',
  search: 'search',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListOutboundCampaignsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">pauseAll</a>() -> ElevenLabs.PauseAllCampaignsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pause every running outbound campaign in the workspace. Paused campaigns place no new calls until resumed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.pauseAll();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">stopAll</a>() -> ElevenLabs.StopAllCampaignsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stop every outbound campaign in the workspace that hasn't finished. Returns `202` while calls already placed are still finishing.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.stopAll();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.SubmitCampaignResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create an outbound campaign that calls or messages each recipient with the agent, within the policy's calling windows, retrying and following up as it allows. Returns `201` for a new campaign. A repeated request, matched by `idempotency_key` or else by its body, returns the existing campaign with `created` false.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.create({
  callName: 'call_name',
  agentId: 'agent_id',
  recipients: [
    {
      conversationInitiationClientData: {
        conversationConfigOverride: {
          asr: {},
          turn: {
            softTimeoutConfig: {},
          },
          tts: {},
          conversation: {},
          agent: {
            prompt: {
              knowledgeBase: [
                {
                  type: 'file',
                  name: 'name',
                  id: 'id',
                },
              ],
            },
          },
        },
      },
    },
  ],
  channelConfig: {
    agentPhoneNumberId: 'agent_phone_number_id',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.SubmitCampaignRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">get</a>(campaignId) -> ElevenLabs.CampaignResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get an outbound campaign and its lead counts.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.get('campaign_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">getProgress</a>(campaignId) -> ElevenLabs.CampaignProgressResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get where an outbound campaign's leads and calls stand, and when its next call is due.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.getProgress('campaign_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">getFollowUpRequests</a>(campaignId) -> ElevenLabs.CampaignFollowUpRequestsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Count the callbacks and redirects contacts asked for during an outbound campaign's calls.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.getFollowUpRequests('campaign_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">pause</a>(campaignId) -> ElevenLabs.CampaignResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pause an outbound campaign. It places no new calls until resumed; calls already placed carry on.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.pause('campaign_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">resume</a>(campaignId) -> ElevenLabs.CampaignResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Resume a paused outbound campaign, including calls an attention item held back.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.resume('campaign_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.<a href="/src/api/resources/agents/resources/outboundCampaigns/client/Client.ts">stop</a>(campaignId) -> ElevenLabs.CampaignResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stop an outbound campaign for good: queued calls are cancelled and no lead is called again. Returns `202` with the campaign `stopping` while calls already placed are still finishing.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.stop('campaign_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OutboundCampaignsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Config

<details><summary><code>client.agents.outboundCampaigns.config.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/config/client/Client.ts">get</a>() -> ElevenLabs.WorkspaceConfigResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the workspace's outbound campaign configuration: the default policy new campaigns take, and per-agent overrides.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.config.get();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `ConfigClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.config.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/config/client/Client.ts">update</a>({ ...params }) -> ElevenLabs.WorkspaceConfigResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create or replace the workspace's outbound campaign configuration. Send the `version` you last read as `expected_version`, or omit it to create the first configuration. A configuration changed since you read it is not replaced. Campaigns keep the policy they started with.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.config.update({
  config: {},
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ReplaceWorkspaceConfigRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConfigClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Leads

<details><summary><code>client.agents.outboundCampaigns.leads.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/leads/client/Client.ts">list</a>(campaignId, { ...params }) -> ElevenLabs.CampaignLeadsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the leads of an outbound campaign, one per recipient.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.leads.list('campaign_id', {
  pageSize: 100,
  search: 'search',
  status: 'in_progress',
  disposition: ['campaign_ended'],
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.outboundCampaigns.ListLeadsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LeadsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.leads.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/leads/client/Client.ts">create</a>(campaignId, { ...params }) -> ElevenLabs.AddLeadsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add recipients to an outbound campaign that isn't a draft, stopping, stopped or failed. Recipients whose `id` the campaign already has are skipped, and a `completed` campaign becomes `active` again.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.leads.create('campaign_id', {
  recipients: [
    {
      conversationInitiationClientData: {
        conversationConfigOverride: {
          asr: {},
          turn: {
            softTimeoutConfig: {},
          },
          tts: {},
          conversation: {},
          agent: {
            prompt: {
              knowledgeBase: [
                {
                  type: 'file',
                  name: 'name',
                  id: 'id',
                },
              ],
            },
          },
        },
      },
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AddLeadsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LeadsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.leads.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/leads/client/Client.ts">get</a>(campaignId, leadId) -> ElevenLabs.LeadDetailResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get one lead of an outbound campaign.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.leads.get('campaign_id', 'lead_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**leadId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LeadsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.leads.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/leads/client/Client.ts">delete</a>(campaignId, leadId) -> ElevenLabs.SuppressLeadResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove a lead from an outbound campaign so it is never called again. Returns `202` when a call already placed may still go through.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.leads.delete('campaign_id', 'lead_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**leadId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LeadsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Calls

<details><summary><code>client.agents.outboundCampaigns.calls.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/calls/client/Client.ts">list</a>(campaignId, { ...params }) -> ElevenLabs.CampaignCallsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the calls of an outbound campaign, newest first: first contacts, retries, callbacks and redirects, whether queued, under way or done.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.calls.list('campaign_id', {
  pageSize: 100,
  leadId: 'lead_id',
  status: 'queued',
  callResult: ['answered'],
  stage: 'queued',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.outboundCampaigns.ListCallsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.calls.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/calls/client/Client.ts">export</a>(campaignId, { ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Download every call of a campaign, with its lead and conversation results, as CSV.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.calls.export('campaign_id', {
  limit: 6,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**campaignId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.agents.outboundCampaigns.ExportCallsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CallsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Attention

<details><summary><code>client.agents.outboundCampaigns.attention.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/attention/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.AttentionPageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List problems in the workspace's outbound campaigns that need you to act, such as an agent or phone number that can no longer be used, newest first. A campaign with an open item holds back the calls it affects.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.attention.list({
  campaignId: 'campaign_id',
  includeResolved: true,
  pageSize: 100,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.outboundCampaigns.ListAttentionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AttentionClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.attention.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/attention/client/Client.ts">retry</a>(attentionId) -> ElevenLabs.AttentionView</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Place the calls a retryable attention item holds back, once its cause is fixed. Resumes the campaign.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.attention.retry('attention_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**attentionId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AttentionClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.outboundCampaigns.attention.<a href="/src/api/resources/agents/resources/outboundCampaigns/resources/attention/client/Client.ts">resolve</a>(attentionId, { ...params }) -> ElevenLabs.AttentionView</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Close an attention item that can't be retried, recording how it was handled.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.outboundCampaigns.attention.resolve('attention_id', {
  resolution: 'resolution',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**attentionId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AttentionResolutionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AttentionClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## UserMemory

<details><summary><code>client.agents.userMemory.<a href="/src/api/resources/agents/resources/userMemory/client/Client.ts">erase</a>(agentId, { ...params }) -> ElevenLabs.EraseUserMemoryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Erase what this agent remembers about an end user: it stops drawing on their earlier conversations, and what it learned from them is deleted. With `opt_out`, it also stops remembering them in future ones. Other agents' memories of the user are kept. The conversations themselves are not deleted; use the Delete Conversation endpoint for that.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.userMemory.erase('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  userId: 'user_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.EraseUserMemoryRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UserMemoryClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.userMemory.<a href="/src/api/resources/agents/resources/userMemory/client/Client.ts">export</a>(agentId, { ...params }) -> ElevenLabs.ExportUserMemoryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a copy of everything this agent remembers about an end user, to answer their request to access or take their data; each agent remembers its users separately. Conversations are not included; use the Get Conversation Details endpoint for those. Someone who reached you under identities that were never linked is a separate user for each.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.userMemory.export('agent_3701k3ttaq12ewp8b7qv5rfyszkz', {
  userId: 'user_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.ExportUserMemoryRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UserMemoryClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Facts

<details><summary><code>client.agents.userMemory.facts.<a href="/src/api/resources/agents/resources/userMemory/resources/facts/client/Client.ts">delete</a>(agentId, factId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete one thing this agent remembers about an end user, e.g. because it is wrong. Earlier and later values of the same fact are kept and listed separately in Export User Memory. The agent still reads the user's recent conversations verbatim, so it can come across it there until those conversations are erased with Erase User Memory or deleted with Delete Conversation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.userMemory.facts.delete(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'umfa_01k6m3w9xq4f2c8t7n5b0r1d2e',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent.

</dd>
</dl>

<dl>
<dd>

**factId:** `string`— ID of the fact, as listed by Export User Memory.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Entities

<details><summary><code>client.agents.userMemory.entities.<a href="/src/api/resources/agents/resources/userMemory/resources/entities/client/Client.ts">delete</a>(agentId, entityId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a person, place or thing this agent remembers from an end user's conversations, together with everything it remembers about it. The agent may learn about it again from later conversations. It still reads the user's recent conversations verbatim, so it can come across it there until those conversations are erased with Erase User Memory or deleted with Delete Conversation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.userMemory.entities.delete(
  'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
  'umen_01k6m3w9xq4f2c8t7n5b0r1d2e',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— The id of an agent.

</dd>
</dl>

<dl>
<dd>

**entityId:** `string`— ID of the entity, as listed by Export User Memory.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EntitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## AgentsUsers

<details><summary><code>client.agents.agentsUsers.<a href="/src/api/resources/agents/resources/agentsUsers/client/Client.ts">findByIdentity</a>({ ...params }) -> ElevenLabs.FindAgentsUserByIdentityResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The end user an active identity belongs to in the caller's workspace, e.g. the `user_id` your conversation initiation data sent for them. Use the returned `user_id` with Erase User Memory or Export User Memory. Never creates a user or identity.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.agentsUsers.findByIdentity({
  value: 'value',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.FindAgentsUserByIdentityRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsUsersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Realtime

<details><summary><code>client.agents.realtime.<a href="/src/api/resources/agents/resources/realtime/client/Client.ts">listConversationGroups</a>({ ...params }) -> ElevenLabs.ConversationGroupsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the realtime conversation groups the current user can view.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.realtime.listConversationGroups({
  pageSize: 100,
  search: 'search',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.agents.ListConversationGroupsRealtimeRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RealtimeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.realtime.<a href="/src/api/resources/agents/resources/realtime/client/Client.ts">createConversationGroup</a>({ ...params }) -> ElevenLabs.ConversationGroupResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a realtime conversation group owned by the current user.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.realtime.createConversationGroup({
  title: 'title',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateConversationGroupRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RealtimeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.realtime.<a href="/src/api/resources/agents/resources/realtime/client/Client.ts">getConversationGroup</a>(conversationGroupId) -> ElevenLabs.ConversationGroupResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a realtime conversation group by id.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.realtime.getConversationGroup('conversation_group_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationGroupId:** `string`— The id of a realtime conversation group.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RealtimeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.realtime.<a href="/src/api/resources/agents/resources/realtime/client/Client.ts">updateConversationGroup</a>(conversationGroupId, { ...params }) -> ElevenLabs.ConversationGroupResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Rename or re-describe a realtime conversation group.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.realtime.updateConversationGroup('conversation_group_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationGroupId:** `string`— The id of a realtime conversation group.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateConversationGroupRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RealtimeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.realtime.<a href="/src/api/resources/agents/resources/realtime/client/Client.ts">deleteConversationGroup</a>(conversationGroupId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a realtime conversation group. Every conversation in it becomes ungrouped, so access granted through the group is revoked.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.realtime.deleteConversationGroup('conversation_group_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationGroupId:** `string`— The id of a realtime conversation group.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RealtimeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.realtime.<a href="/src/api/resources/agents/resources/realtime/client/Client.ts">setConversationGroup</a>(conversationId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Place a realtime conversation in a conversation group, moving it out of its current group if it has one.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.realtime.setConversationGroup('conversation_id', {
  conversationGroupId: 'conversation_group_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of a realtime conversation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.SetConversationGroupRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RealtimeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.realtime.<a href="/src/api/resources/agents/resources/realtime/client/Client.ts">clearConversationGroup</a>(conversationId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove a realtime conversation from its conversation group.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.realtime.clearConversationGroup('conversation_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— The id of a realtime conversation.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RealtimeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.agents.realtime.<a href="/src/api/resources/agents/resources/realtime/client/Client.ts">createClientSecret</a>({ ...params }) -> ElevenLabs.ClientSecretResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create an ephemeral client secret for authenticating browser-based Realtime API sessions.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.realtime.createClientSecret();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateClientSecretRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RealtimeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## TextToSpeech

<details><summary><code>client.textToSpeech.<a href="/src/api/resources/textToSpeech/client/Client.ts">convert</a>(voiceId, { ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Converts text into speech using a voice of your choice and returns audio.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToSpeech.convert('JBFqnCBsd6RMkjVDRZzb', {
  enableLogging: true,
  optimizeStreamingLatency: 10,
  outputFormat: 'mp3_44100_128',
  text: 'The first move is what sets everything in motion.',
  modelId: 'eleven_multilingual_v2',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyTextToSpeechFull`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.textToSpeech.<a href="/src/api/resources/textToSpeech/client/Client.ts">convertWithTimestamps</a>(voiceId, { ...params }) -> ElevenLabs.AudioWithTimestampsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Generate speech from text with precise character-level timing information for audio-text synchronization.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToSpeech.convertWithTimestamps('21m00Tcm4TlvDq8ikWAM', {
  enableLogging: true,
  optimizeStreamingLatency: 6,
  outputFormat: 'alaw_8000',
  text: 'This is a test for the API of ElevenLabs.',
  languageCode: 'language_code',
  voiceSettings: {},
  seed: 7,
  previousText: 'previous_text',
  nextText: 'next_text',
  usePvcAsIvc: true,
  applyTextNormalization: 'auto',
  applyLanguageTextNormalization: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyTextToSpeechFullWithTimestamps`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.textToSpeech.<a href="/src/api/resources/textToSpeech/client/Client.ts">stream</a>(voiceId, { ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Converts text into speech using a voice of your choice and returns audio as an audio stream.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToSpeech.stream('JBFqnCBsd6RMkjVDRZzb', {
  enableLogging: true,
  optimizeStreamingLatency: 123,
  outputFormat: 'mp3_44100_128',
  text: 'The first move is what sets everything in motion.',
  modelId: 'eleven_multilingual_v2',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.StreamTextToSpeechRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.textToSpeech.<a href="/src/api/resources/textToSpeech/client/Client.ts">streamWithTimestamps</a>(voiceId, { ...params }) -> core.Stream&lt;ElevenLabs.StreamingAudioChunkWithTimestampsResponse&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Converts text into speech using a voice of your choice and returns a stream of JSONs containing audio as a base64 encoded string together with information on when which character was spoken.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.textToSpeech.streamWithTimestamps('JBFqnCBsd6RMkjVDRZzb', {
  enableLogging: true,
  optimizeStreamingLatency: 8,
  outputFormat: 'mp3_44100_128',
  text: 'The first move is what sets everything in motion.',
  modelId: 'eleven_multilingual_v2',
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.StreamTextToSpeechWithTimestampsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## TextToSpeech

<details><summary><code>client.flows.textToSpeech.<a href="/src/api/resources/flows/resources/textToSpeech/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.MediaGenerationListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the speech generations created through this API, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.textToSpeech.list({
  cursor: 'cursor',
  pageSize: 30,
  status: 'pending',
  modelId: 'model_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.flows.ListTextToSpeechRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.textToSpeech.<a href="/src/api/resources/flows/resources/textToSpeech/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.MediaGenerationCreateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start a speech generation with the selected model. Charged per character via text-to-speech billing. Use this over `/v1/text-to-speech` for the asynchronous generation lifecycle or for models not offered there; for direct, synchronous speech synthesis, prefer `/v1/text-to-speech`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.textToSpeech.create({
  webhook: {
    type: 'all',
  },
  text: 'The first move is what sets everything in motion.',
  voice: 'JBFqnCBsd6RMkjVDRZzb',
  modelId: 'eleven_flash_v2_5',
  languageCode: 'language_code',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.TextToSpeechGenerationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.textToSpeech.<a href="/src/api/resources/flows/resources/textToSpeech/client/Client.ts">get</a>(generationId) -> ElevenLabs.MediaGenerationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the status of a speech generation, and retrieve its output URL once completed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.textToSpeech.get('generation_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**generationId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Video

<details><summary><code>client.flows.video.<a href="/src/api/resources/flows/resources/video/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.MediaGenerationListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the video generations created through this API, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.video.list({
  cursor: 'cursor',
  pageSize: 30,
  status: 'pending',
  modelId: 'model_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.flows.ListVideoRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VideoClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.video.<a href="/src/api/resources/flows/resources/video/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.MediaGenerationCreateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start a video generation with the selected model.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.video.create({
  webhook: {
    type: 'all',
  },
  modelId: 'creatify-aurora',
  image: {
    type: 'generation',
    generationId: 'JWr5N6X9ZTqf8jD2LmQb',
  },
  audio: {
    type: 'generation',
    generationId: 'JWr5N6X9ZTqf8jD2LmQb',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.VideoGenerationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VideoClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.video.<a href="/src/api/resources/flows/resources/video/client/Client.ts">get</a>(generationId) -> ElevenLabs.MediaGenerationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the status of a video generation, and retrieve its output URL once completed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.video.get('generation_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**generationId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `VideoClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Image

<details><summary><code>client.flows.image.<a href="/src/api/resources/flows/resources/image/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.MediaGenerationListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the image generations created through this API, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.image.list({
  cursor: 'cursor',
  pageSize: 30,
  status: 'pending',
  modelId: 'model_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.flows.ListImageRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ImageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.image.<a href="/src/api/resources/flows/resources/image/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.MediaGenerationCreateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start an image generation with the selected model.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.image.create({
  webhook: {
    type: 'all',
  },
  prompt: 'A corgi in a tiny lifeguard chair on a sunlit beach at golden hour, photorealistic',
  modelId: 'gpt-image-1',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ImageGenerationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ImageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.image.<a href="/src/api/resources/flows/resources/image/client/Client.ts">get</a>(generationId) -> ElevenLabs.MediaGenerationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the status of an image generation, and retrieve its output URL once completed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.image.get('generation_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**generationId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ImageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Templates

<details><summary><code>client.flows.templates.<a href="/src/api/resources/flows/resources/templates/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.TemplateListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the published flows templates in your workspace, together with each runnable version's inputs and outputs. Use the ids here as `template_id` / `version_id` on `POST /v1/flows/templates/{template_id}/runs`. Versions built on models that are not available to you through the API are left out, so `versions` is empty when none of a template's published versions is runnable through this API. Templates shared with you by link, or published to Explore from another workspace, are not listed but can still be fetched and run by `template_id`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.templates.list({
  cursor: 'cursor',
  pageSize: 10,
  versionsPerTemplate: 3,
  search: 'search',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.flows.ListTemplatesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TemplatesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.templates.<a href="/src/api/resources/flows/resources/templates/client/Client.ts">get</a>(templateId, { ...params }) -> ElevenLabs.TemplateSummary</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve one flows template, together with each runnable version's inputs and outputs. `versions` is empty when no published version is runnable through this API. Works for any template you can open, including templates shared with you by link or published to Explore from another workspace, which `GET /v1/flows/templates` does not list.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.templates.get('template_id', {
  versionsPerTemplate: 10,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**templateId:** `string`— The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.flows.GetTemplatesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TemplatesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Runs

<details><summary><code>client.flows.templates.runs.<a href="/src/api/resources/flows/resources/templates/resources/runs/client/Client.ts">list</a>(templateId, { ...params }) -> ElevenLabs.TemplateRunListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List this template's runs created through this API, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.templates.runs.list('template_id', {
  cursor: 'cursor',
  pageSize: 30,
  versionId: 'version_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**templateId:** `string`— The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.flows.templates.ListRunsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.templates.runs.<a href="/src/api/resources/flows/resources/templates/resources/runs/client/Client.ts">create</a>(templateId, { ...params }) -> ElevenLabs.TemplateRunResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start a run of a flows template. Pass `version_id` to pin a snapshot, or omit it / pass `latest` to run the latest published version. Set input values under `inputs`, keyed by input port id. The response is the run in its initial state, with every output already listed under its port id in `outputs`. Include `webhook` to receive a `flows_template_run` event carrying the finished run once its `status` is `completed` or `failed`; this is the recommended way to wait. Without one, fetch `GET /v1/flows/templates/{template_id}/runs/{run_id}` at a modest interval until the `status` is terminal.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.templates.runs.create('template_id', {
  inputs: {
    inputs: 'magna nostr',
  },
  versionId: 'version_id',
  webhook: {
    type: 'all',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**templateId:** `string`— The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.TemplateRunCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.flows.templates.runs.<a href="/src/api/resources/flows/resources/templates/resources/runs/client/Client.ts">get</a>(templateId, runId) -> ElevenLabs.TemplateRunResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve a template run: its `status`, rolled up from its outputs, and each output's own status and download URL once completed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.flows.templates.runs.get('template_id', 'run_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**templateId:** `string`— The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.

</dd>
</dl>

<dl>
<dd>

**runId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## TextToDialogue

<details><summary><code>client.textToDialogue.<a href="/src/api/resources/textToDialogue/client/Client.ts">convert</a>({ ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Converts a list of text and voice ID pairs into speech (dialogue) and returns audio.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToDialogue.convert({
  outputFormat: 'alaw_8000',
  enableLogging: true,
  inputs: [
    {
      text: '[giggling] Knock knock',
      voiceId: 'JBFqnCBsd6RMkjVDRZzb',
    },
    {
      text: '[curious] Who is there?',
      voiceId: 'Aw4FAjKCGjjNkVhN1Xmq',
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyTextToDialogueMultiVoiceV1TextToDialoguePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToDialogueClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.textToDialogue.<a href="/src/api/resources/textToDialogue/client/Client.ts">stream</a>({ ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Converts a list of text and voice ID pairs into speech (dialogue) and returns an audio stream.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToDialogue.stream({
  outputFormat: 'mp3_22050_32',
  enableLogging: true,
  inputs: [
    {
      text: '[giggling] Knock knock',
      voiceId: 'JBFqnCBsd6RMkjVDRZzb',
    },
    {
      text: '[curious] Who is there?',
      voiceId: 'Aw4FAjKCGjjNkVhN1Xmq',
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToDialogueClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.textToDialogue.<a href="/src/api/resources/textToDialogue/client/Client.ts">streamWithTimestamps</a>({ ...params }) -> core.Stream&lt;ElevenLabs.StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Converts a list of text and voice ID pairs into speech (dialogue) and returns a stream of JSON blobs containing audio as a base64 encoded string and timestamps

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.textToDialogue.streamWithTimestamps({
  outputFormat: 'mp3_22050_32',
  enableLogging: true,
  inputs: [
    {
      text: 'text',
      voiceId: 'voice_id',
    },
  ],
  languageCode: 'language_code',
  settings: {},
  seed: 1,
  applyTextNormalization: 'auto',
  usePvcAsIvc: true,
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyTextToDialogueStreamWithTimestamps`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToDialogueClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.textToDialogue.<a href="/src/api/resources/textToDialogue/client/Client.ts">convertWithTimestamps</a>({ ...params }) -> ElevenLabs.AudioWithTimestampsAndVoiceSegmentsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Generate dialogue from text with precise character-level timing information for audio-text synchronization.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToDialogue.convertWithTimestamps({
  outputFormat: 'alaw_8000',
  enableLogging: true,
  inputs: [
    {
      text: 'text',
      voiceId: 'voice_id',
    },
  ],
  languageCode: 'language_code',
  settings: {},
  seed: 10,
  applyTextNormalization: 'auto',
  usePvcAsIvc: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyTextToDialogueFullWithTimestamps`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToDialogueClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## SpeechToSpeech

<details><summary><code>client.speechToSpeech.<a href="/src/api/resources/speechToSpeech/client/Client.ts">convert</a>(voiceId, { ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Transform audio from one voice to another. Maintain full control over emotion, timing and delivery.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechToSpeech.convert('JBFqnCBsd6RMkjVDRZzb', {
  enableLogging: true,
  optimizeStreamingLatency: 4,
  outputFormat: 'mp3_44100_128',
  audio: new ArrayBuffer(0),
  modelId: 'eleven_multilingual_sts_v2',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodySpeechToSpeechV1SpeechToSpeechVoiceIdPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.speechToSpeech.<a href="/src/api/resources/speechToSpeech/client/Client.ts">stream</a>(voiceId, { ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream audio from one voice to another. Maintain full control over emotion, timing and delivery.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechToSpeech.stream('JBFqnCBsd6RMkjVDRZzb', {
  enableLogging: true,
  optimizeStreamingLatency: 123,
  outputFormat: 'mp3_44100_128',
  audio: new ArrayBuffer(0),
  modelId: 'eleven_multilingual_sts_v2',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— ID of the voice to be used. Use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodySpeechToSpeechStreamingV1SpeechToSpeechVoiceIdStreamPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechToSpeechClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## TextToVoice

<details><summary><code>client.textToVoice.<a href="/src/api/resources/textToVoice/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.Voice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a voice from previously generated voice preview. This endpoint should be called after you fetched a generated_voice_id using POST /v1/text-to-voice/design or POST /v1/text-to-voice/:voice_id/remix.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToVoice.create({
  voiceName: 'Sassy squeaky mouse',
  voiceDescription: 'A sassy squeaky mouse',
  generatedVoiceId: '37HceQefKmEi3bGovXjL',
  labels: {
    labels: 'labels',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToVoiceClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.textToVoice.<a href="/src/api/resources/textToVoice/client/Client.ts">design</a>({ ...params }) -> ElevenLabs.VoiceDesignPreviewResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Design a voice via a prompt. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create a voice use the generated_voice_id of the preferred preview with the /v1/text-to-voice endpoint.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToVoice.design({
  outputFormat: 'mp3_22050_32',
  voiceDescription: 'A sassy squeaky mouse',
  modelId: 'eleven_multilingual_ttv_v2',
  text: 'labore ipsum Lorem culpairure Lorem adipisicingExcepteur dolor culpa inaliquip voluptatequis voluptate deserunt',
  loudness: 0.5,
  seed: 1604443247,
  guidanceScale: 5,
  streamPreviews: true,
  shouldEnhance: true,
  remixingSessionId: 'remixing_session_id',
  remixingSessionIterationId: 'remixing_session_iteration_id',
  quality: -0.97,
  promptStrength: 0.15,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.VoiceDesignRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToVoiceClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.textToVoice.<a href="/src/api/resources/textToVoice/client/Client.ts">remix</a>(voiceId, { ...params }) -> ElevenLabs.VoiceDesignPreviewResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remix an existing voice via a prompt. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create a voice use the generated_voice_id of the preferred preview with the /v1/text-to-voice endpoint.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToVoice.remix('21m00Tcm4TlvDq8ikWAM', {
  outputFormat: 'mp3_22050_32',
  voiceDescription: 'Make the voice have a higher pitch.',
  text: 'elit dolor minimveniamdolore ex consecteturreprehenderitaute aliquipcupidatat Ut suntlaborum sunt occaecat eu aliquip',
  loudness: 0.5,
  seed: 1433030743,
  guidanceScale: 5,
  streamPreviews: true,
  remixingSessionId: 'remixing_session_id',
  remixingSessionIterationId: 'remixing_session_iteration_id',
  promptStrength: 0.4,
  modelId: 'eleven_ttv_v3',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**voiceId:** `string`— Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.VoiceRemixRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TextToVoiceClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Preview

<details><summary><code>client.textToVoice.preview.<a href="/src/api/resources/textToVoice/resources/preview/client/Client.ts">stream</a>(generatedVoiceId) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream a voice preview that was created via the /v1/text-to-voice/design endpoint.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.textToVoice.preview.stream('37HceQefKmEi3bGovXjL');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**generatedVoiceId:** `string`— The generated_voice_id to stream.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PreviewClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## User

<details><summary><code>client.user.<a href="/src/api/resources/user/client/Client.ts">get</a>({ ...params }) -> ElevenLabs.User</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets information about the user

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.user.get({
  includePicture: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.GetUserRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UserClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Subscription

<details><summary><code>client.user.subscription.<a href="/src/api/resources/user/resources/subscription/client/Client.ts">get</a>() -> ElevenLabs.Subscription</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets extended information about the users subscription

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.user.subscription.get();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `SubscriptionClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Studio

<details><summary><code>client.studio.<a href="/src/api/resources/studio/client/Client.ts">createPodcast</a>({ ...params }) -> ElevenLabs.PodcastProjectResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create and auto-convert a podcast project. Currently, the LLM cost is covered by us but you will still be charged for the audio generation. In the future, you will be charged for both the LLM and audio generation costs.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.createPodcast({
  safetyIdentifier: 'safety-identifier',
  modelId: 'eleven_multilingual_v2',
  mode: {
    conversation: {
      hostVoiceId: 'host_voice_id',
      guestVoiceId: 'guest_voice_id',
    },
  },
  source: {
    type: 'text',
    text: 'text',
  },
  qualityPreset: 'standard',
  durationScale: 'short',
  language: 'ci',
  intro: 'intro',
  outro: 'outro',
  instructionsPrompt: 'instructions_prompt',
  callbackUrl: 'callback_url',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreatePodcastV1StudioPodcastsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `StudioClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Projects

<details><summary><code>client.studio.projects.<a href="/src/api/resources/studio/resources/projects/client/Client.ts">list</a>() -> ElevenLabs.GetProjectsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of your Studio projects with metadata.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `ProjectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.<a href="/src/api/resources/studio/resources/projects/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AddProjectResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new Studio project, it can be either initialized as blank, from a document or from a URL.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.create({
  name: 'Project 1',
  defaultTitleVoiceId: 'default_title_voice_id',
  defaultParagraphVoiceId: 'default_paragraph_voice_id',
  defaultModelId: 'default_model_id',
  fromUrl: 'from_url',
  fromContentJson:
    '[{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]',
  qualityPreset: 'standard',
  title: 'title',
  author: 'author',
  description: 'description',
  targetAudience: 'children',
  language: 'ut',
  contentType: 'content_type',
  originalPublicationDate: '7516',
  matureContent: true,
  isbnNumber: 'isbn_number',
  acxVolumeNormalization: true,
  volumeNormalization: true,
  callbackUrl: 'callback_url',
  fiction: 'fiction',
  sourceType: 'blank',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateStudioProjectV1StudioProjectsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.<a href="/src/api/resources/studio/resources/projects/client/Client.ts">get</a>(projectId, { ...params }) -> ElevenLabs.ProjectExtendedResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns information about a specific Studio project. This endpoint returns more detailed information about a project than `GET /v1/studio`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.get('21m00Tcm4TlvDq8ikWAM', {
  shareId: 'share_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.studio.GetProjectsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.<a href="/src/api/resources/studio/resources/projects/client/Client.ts">update</a>(projectId, { ...params }) -> ElevenLabs.EditProjectResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates the specified Studio project by setting the values of the parameters passed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.update('21m00Tcm4TlvDq8ikWAM', {
  name: 'Project 1',
  defaultTitleVoiceId: '21m00Tcm4TlvDq8ikWAM',
  defaultParagraphVoiceId: '21m00Tcm4TlvDq8ikWAM',
  title: 'title',
  author: 'author',
  isbnNumber: 'isbn_number',
  volumeNormalization: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateStudioProjectV1StudioProjectsProjectIdPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.<a href="/src/api/resources/studio/resources/projects/client/Client.ts">delete</a>(projectId) -> ElevenLabs.DeleteProjectResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes a Studio project.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.delete('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.<a href="/src/api/resources/studio/resources/projects/client/Client.ts">convert</a>(projectId, { ...params }) -> ElevenLabs.ConvertProjectResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Starts conversion of a Studio project and all of its chapters.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.convert('21m00Tcm4TlvDq8ikWAM', {
  regenerateOutdated: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.studio.ConvertProjectsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.<a href="/src/api/resources/studio/resources/projects/client/Client.ts">getMutedTracks</a>(projectId) -> ElevenLabs.ProjectMutedTracksResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of chapter IDs that have muted tracks in a project.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.getMutedTracks('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the Studio project.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProjectsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## PronunciationDictionaries

<details><summary><code>client.studio.projects.pronunciationDictionaries.<a href="/src/api/resources/studio/resources/projects/resources/pronunciationDictionaries/client/Client.ts">create</a>(projectId, { ...params }) -> ElevenLabs.CreatePronunciationDictionaryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a set of pronunciation dictionaries acting on a project. This will automatically mark text within this project as requiring reconverting where the new dictionary would apply or the old one no longer does.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.pronunciationDictionaries.create('21m00Tcm4TlvDq8ikWAM', {
  pronunciationDictionaryLocators: [
    {
      pronunciationDictionaryId: 'pronunciation_dictionary_id',
    },
  ],
  invalidateAffectedText: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationDictionariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Content

<details><summary><code>client.studio.projects.content.<a href="/src/api/resources/studio/resources/projects/resources/content/client/Client.ts">update</a>(projectId, { ...params }) -> ElevenLabs.EditProjectResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates Studio project content.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.content.update('21m00Tcm4TlvDq8ikWAM', {
  fromUrl: 'from_url',
  fromContentJson:
    '[{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ContentClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Chapters

<details><summary><code>client.studio.projects.chapters.<a href="/src/api/resources/studio/resources/projects/resources/chapters/client/Client.ts">convert</a>(projectId, chapterId, { ...params }) -> ElevenLabs.ConvertChapterResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Starts conversion of a specific chapter.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.convert('21m00Tcm4TlvDq8ikWAM', '21m00Tcm4TlvDq8ikWAM', {
  regenerateOutdated: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**chapterId:** `string`— The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.studio.projects.ConvertChaptersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChaptersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.chapters.<a href="/src/api/resources/studio/resources/projects/resources/chapters/client/Client.ts">list</a>(projectId) -> ElevenLabs.GetChaptersResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of a Studio project's chapters.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.list('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the Studio project.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChaptersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.chapters.<a href="/src/api/resources/studio/resources/projects/resources/chapters/client/Client.ts">create</a>(projectId, { ...params }) -> ElevenLabs.AddChapterResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new chapter either as blank or from a URL.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.create('21m00Tcm4TlvDq8ikWAM', {
  name: 'Chapter 1',
  fromUrl: 'from_url',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the Studio project.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateChapterV1StudioProjectsProjectIdChaptersPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChaptersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.chapters.<a href="/src/api/resources/studio/resources/projects/resources/chapters/client/Client.ts">get</a>(projectId, chapterId) -> ElevenLabs.ChapterWithContentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns information about a specific chapter.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.get('21m00Tcm4TlvDq8ikWAM', '21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**chapterId:** `string`— The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChaptersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.chapters.<a href="/src/api/resources/studio/resources/projects/resources/chapters/client/Client.ts">update</a>(projectId, chapterId, { ...params }) -> ElevenLabs.EditChapterResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates a chapter.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.update('21m00Tcm4TlvDq8ikWAM', '21m00Tcm4TlvDq8ikWAM', {
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**chapterId:** `string`— The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChaptersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.chapters.<a href="/src/api/resources/studio/resources/projects/resources/chapters/client/Client.ts">delete</a>(projectId, chapterId) -> ElevenLabs.DeleteChapterResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes a chapter.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.delete('21m00Tcm4TlvDq8ikWAM', '21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**chapterId:** `string`— The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChaptersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Snapshots

<details><summary><code>client.studio.projects.chapters.snapshots.<a href="/src/api/resources/studio/resources/projects/resources/chapters/resources/snapshots/client/Client.ts">list</a>(projectId, chapterId) -> ElevenLabs.ChapterSnapshotsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets information about all the snapshots of a chapter. Each snapshot can be downloaded as audio. Whenever a chapter is converted a snapshot will automatically be created.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.snapshots.list(
  '21m00Tcm4TlvDq8ikWAM',
  '21m00Tcm4TlvDq8ikWAM',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**chapterId:** `string`— The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.chapters.snapshots.<a href="/src/api/resources/studio/resources/projects/resources/chapters/resources/snapshots/client/Client.ts">get</a>(projectId, chapterId, chapterSnapshotId) -> ElevenLabs.ChapterSnapshotExtendedResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the chapter snapshot.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.snapshots.get(
  '21m00Tcm4TlvDq8ikWAM',
  '21m00Tcm4TlvDq8ikWAM',
  '21m00Tcm4TlvDq8ikWAM',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the Studio project.

</dd>
</dl>

<dl>
<dd>

**chapterId:** `string`— The ID of the chapter.

</dd>
</dl>

<dl>
<dd>

**chapterSnapshotId:** `string`— The ID of the chapter snapshot.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.chapters.snapshots.<a href="/src/api/resources/studio/resources/projects/resources/chapters/resources/snapshots/client/Client.ts">stream</a>(projectId, chapterId, chapterSnapshotId, { ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream the audio from a chapter snapshot. Use `GET /v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots` to return the snapshots of a chapter.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.chapters.snapshots.stream(
  '21m00Tcm4TlvDq8ikWAM',
  '21m00Tcm4TlvDq8ikWAM',
  '21m00Tcm4TlvDq8ikWAM',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**chapterId:** `string`— The ID of the chapter to be used. You can use the [List project chapters](/docs/api-reference/studio/get-chapters) endpoint to list all the available chapters.

</dd>
</dl>

<dl>
<dd>

**chapterSnapshotId:** `string`— The ID of the chapter snapshot to be used. You can use the [List project chapter snapshots](/docs/api-reference/studio/get-snapshots) endpoint to list all the available snapshots.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Snapshots

<details><summary><code>client.studio.projects.snapshots.<a href="/src/api/resources/studio/resources/projects/resources/snapshots/client/Client.ts">list</a>(projectId) -> ElevenLabs.ProjectSnapshotsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a list of snapshots for a Studio project.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.snapshots.list('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the Studio project.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.snapshots.<a href="/src/api/resources/studio/resources/projects/resources/snapshots/client/Client.ts">get</a>(projectId, projectSnapshotId) -> ElevenLabs.ProjectSnapshotExtendedResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the project snapshot.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.snapshots.get('21m00Tcm4TlvDq8ikWAM', '21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the Studio project.

</dd>
</dl>

<dl>
<dd>

**projectSnapshotId:** `string`— The ID of the Studio project snapshot.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.snapshots.<a href="/src/api/resources/studio/resources/projects/resources/snapshots/client/Client.ts">stream</a>(projectId, projectSnapshotId, { ...params }) -> string</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream the audio from a Studio project snapshot.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.snapshots.stream('21m00Tcm4TlvDq8ikWAM', '21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**projectSnapshotId:** `string`— The ID of the Studio project snapshot.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.studio.projects.snapshots.<a href="/src/api/resources/studio/resources/projects/resources/snapshots/client/Client.ts">streamArchive</a>(projectId, projectSnapshotId) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a compressed archive of the Studio project's audio.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.studio.projects.snapshots.streamArchive(
  '21m00Tcm4TlvDq8ikWAM',
  '21m00Tcm4TlvDq8ikWAM',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**projectSnapshotId:** `string`— The ID of the Studio project snapshot.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## PronunciationDictionaries

<details><summary><code>client.pronunciationDictionaries.<a href="/src/api/resources/pronunciationDictionaries/client/Client.ts">createFromFile</a>({ ...params }) -> ElevenLabs.AddPronunciationDictionaryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new pronunciation dictionary from a lexicon .PLS file

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.createFromFile({
  name: 'My Dictionary',
  description: 'description',
  workspaceAccess: 'admin',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationDictionariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pronunciationDictionaries.<a href="/src/api/resources/pronunciationDictionaries/client/Client.ts">createFromRules</a>({ ...params }) -> ElevenLabs.AddPronunciationDictionaryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new pronunciation dictionary from provided rules.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.createFromRules({
  rules: [
    {
      stringToReplace: 'string_to_replace',
      alias: 'alias',
    },
  ],
  name: 'My Dictionary',
  description: 'description',
  workspaceAccess: 'admin',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationDictionariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pronunciationDictionaries.<a href="/src/api/resources/pronunciationDictionaries/client/Client.ts">get</a>(pronunciationDictionaryId) -> ElevenLabs.GetPronunciationDictionaryWithRulesResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get metadata for a pronunciation dictionary

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.get('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**pronunciationDictionaryId:** `string`— The id of the pronunciation dictionary

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationDictionariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pronunciationDictionaries.<a href="/src/api/resources/pronunciationDictionaries/client/Client.ts">update</a>(pronunciationDictionaryId, { ...params }) -> ElevenLabs.GetPronunciationDictionaryMetadataResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Partially update the pronunciation dictionary without changing the version

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.update('21m00Tcm4TlvDq8ikWAM', {
  archived: true,
  name: 'My Dictionary',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**pronunciationDictionaryId:** `string`— The id of the pronunciation dictionary

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationDictionariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pronunciationDictionaries.<a href="/src/api/resources/pronunciationDictionaries/client/Client.ts">download</a>(dictionaryId, versionId) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a PLS file with a pronunciation dictionary version rules

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.download('21m00Tcm4TlvDq8ikWAM', 'BdF0s0aZ3oFoKnDYdTox');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**dictionaryId:** `string`— The id of the pronunciation dictionary

</dd>
</dl>

<dl>
<dd>

**versionId:** `string`— The id of the pronunciation dictionary version

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationDictionariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pronunciationDictionaries.<a href="/src/api/resources/pronunciationDictionaries/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.GetPronunciationDictionariesMetadataResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a list of the pronunciation dictionaries you have access to and their metadata

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.list({
  cursor: 'cursor',
  pageSize: 30,
  sort: 'creation_time_unix',
  sortDirection: 'sort_direction',
  includeArchived: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListPronunciationDictionariesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationDictionariesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Rules

<details><summary><code>client.pronunciationDictionaries.rules.<a href="/src/api/resources/pronunciationDictionaries/resources/rules/client/Client.ts">set</a>(pronunciationDictionaryId, { ...params }) -> ElevenLabs.PronunciationDictionaryRulesResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replaces all existing rules on the pronunciation dictionary with the provided ones.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.rules.set('21m00Tcm4TlvDq8ikWAM', {
  rules: [
    {
      stringToReplace: 'string_to_replace',
      alias: 'alias',
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**pronunciationDictionaryId:** `string`— The id of the pronunciation dictionary

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pronunciationDictionaries.rules.<a href="/src/api/resources/pronunciationDictionaries/resources/rules/client/Client.ts">add</a>(pronunciationDictionaryId, { ...params }) -> ElevenLabs.PronunciationDictionaryRulesResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add rules to the pronunciation dictionary. If a rule with the same string_to_replace already exists, it will be replaced.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.rules.add('21m00Tcm4TlvDq8ikWAM', {
  rules: [
    {
      stringToReplace: 'string_to_replace',
      alias: 'alias',
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**pronunciationDictionaryId:** `string`— The id of the pronunciation dictionary

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.PronunciationDictionary`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pronunciationDictionaries.rules.<a href="/src/api/resources/pronunciationDictionaries/resources/rules/client/Client.ts">remove</a>(pronunciationDictionaryId, { ...params }) -> ElevenLabs.PronunciationDictionaryRulesResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove rules from the pronunciation dictionary

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pronunciationDictionaries.rules.remove('21m00Tcm4TlvDq8ikWAM', {
  ruleStrings: ['rule_strings'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**pronunciationDictionaryId:** `string`— The id of the pronunciation dictionary

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.RemovePronunciationDictionaryRulesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## AudioNative

<details><summary><code>client.audioNative.<a href="/src/api/resources/audioNative/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AudioNativeCreateProjectResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates Audio Native enabled project, optionally starts conversion and returns project ID and embeddable HTML snippet.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioNative.create({
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreatesAudioNativeEnabledProjectV1AudioNativePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioNativeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.audioNative.<a href="/src/api/resources/audioNative/client/Client.ts">getSettings</a>(projectId) -> ElevenLabs.GetAudioNativeProjectSettingsResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get player settings for the specific project.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioNative.getSettings('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the Studio project.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioNativeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.audioNative.<a href="/src/api/resources/audioNative/client/Client.ts">update</a>(projectId, { ...params }) -> ElevenLabs.AudioNativeEditContentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates content for the specific AudioNative Project.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioNative.update('21m00Tcm4TlvDq8ikWAM');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**projectId:** `string`— The ID of the project to be used. You can use the [List projects](/docs/api-reference/studio/get-projects) endpoint to list all the available projects.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioNativeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.audioNative.<a href="/src/api/resources/audioNative/client/Client.ts">updateContentFromUrl</a>({ ...params }) -> ElevenLabs.AudioNativeEditContentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Finds an AudioNative project matching the provided URL, extracts content from the URL, updates the project content, and queues it for conversion and auto-publishing.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.audioNative.updateContentFromUrl({
  url: 'https://elevenlabs.io/blog/the_first_ai_that_can_laugh/',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AudioNativeClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Lipsync

<details><summary><code>client.lipsync.<a href="/src/api/resources/lipsync/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.LipsyncResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a lipsync job, which re-renders the speakers' lip movements in a video to match an audio track: the video's own audio, or separately supplied audio (`audio_file` or `audio_url`) that replaces it. Returns as soon as the job exists, before the media has been fetched. The job starts `preparing`, is `queued` until a lipsync worker picks it up, then `processing`; fetch it until it is `completed`, when `outputs.synced_video` holds the lipsynced video, `rejected` if the source can't be lipsynced, or `failed`. The video can be at most 60 minutes long. The lipsynced video keeps the source's resolution, up to 4K. Videos above 1080p can be at most 15 minutes long. A workspace can have at most 2 jobs in progress at once, or 5 on an enterprise plan.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.lipsync.create();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateLipsyncJobV1LipsyncPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LipsyncClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.lipsync.<a href="/src/api/resources/lipsync/client/Client.ts">get</a>(lipsyncId) -> ElevenLabs.LipsyncResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a lipsync job's status. Once it is `completed`, `outputs.synced_video` holds a signed download URL for the lipsynced video; if it `failed` or was `rejected`, `error` says why.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.lipsync.get('lipsync_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**lipsyncId:** `string`— Identifier of the lipsync job to fetch.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LipsyncClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.lipsync.<a href="/src/api/resources/lipsync/client/Client.ts">delete</a>(lipsyncId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a lipsync job and all of its media, including the lipsynced video. The job can no longer be fetched.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.lipsync.delete('lipsync_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**lipsyncId:** `string`— Identifier of the lipsync job to delete.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LipsyncClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## SpeechToText

<details><summary><code>client.speechToText.<a href="/src/api/resources/speechToText/client/Client.ts">convert</a>({ ...params }) -> ElevenLabs.ConvertSpeechToTextResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Transcribe an audio or video file. If webhook is set to true, the request will be processed asynchronously and results sent to configured webhooks. When use_multi_channel is true and the provided audio has multiple channels, a 'transcripts' object with separate transcripts for each channel is returned; set multichannel_output_style='combined' to instead receive a single transcript with all channels merged and sorted by time. Otherwise, returns a single transcript. The optional webhook_metadata parameter allows you to attach custom data that will be included in webhook responses for request correlation and tracking.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechToText.convert({
  token: 'token',
  enableLogging: true,
  modelId: 'scribe_v2',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodySpeechToTextV1SpeechToTextPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechToTextClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Transcripts

<details><summary><code>client.speechToText.transcripts.<a href="/src/api/resources/speechToText/resources/transcripts/client/Client.ts">get</a>(transcriptionId) -> ElevenLabs.GetTranscriptsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve a previously generated transcript by its ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechToText.transcripts.get('transcription_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**transcriptionId:** `string`— The unique ID of the transcript to retrieve

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.speechToText.transcripts.<a href="/src/api/resources/speechToText/resources/transcripts/client/Client.ts">delete</a>(transcriptionId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a previously generated transcript by its ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechToText.transcripts.delete('transcription_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**transcriptionId:** `string`— The unique ID of the transcript to delete

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TranscriptsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Models

<details><summary><code>client.models.<a href="/src/api/resources/models/client/Client.ts">list</a>() -> ElevenLabs.Model[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets a list of available models.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.models.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `ModelsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## ContentProvenance

<details><summary><code>client.contentProvenance.<a href="/src/api/resources/contentProvenance/client/Client.ts">watermark</a>({ ...params }) -> ElevenLabs.WatermarkCheck</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Check an audio file for an embedded ElevenLabs watermark. This endpoint is in beta and may change.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.contentProvenance.watermark({
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCheckWatermarkV1ContentProvenanceWatermarkPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ContentProvenanceClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Receptionists

<details><summary><code>client.reception.receptionists.<a href="/src/api/resources/reception/resources/receptionists/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionCustomerFacingAgentResponse[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List every customer-facing receptionist for the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.list({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListReceptionistsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ReceptionistsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.<a href="/src/api/resources/reception/resources/receptionists/client/Client.ts">update</a>(agentId, { ...params }) -> ElevenLabs.ReceptionCustomerFacingAgentResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a receptionist's display name, config and/or widget appearance.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.update('agent_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  config: {
    voiceId: '21m00Tcm4TlvDq8ikWAM',
    firstMessage: 'Hi, thanks for calling Bloom Salon! How can I help you today?',
  },
  name: 'name',
  widget: {
    orbColor1: '#2792dc',
    orbColor2: '#9ce6e6',
    variant: 'tiny',
    placement: 'top-left',
    dismissible: true,
    mainLabel: 'main_label',
    startCall: 'start_call',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionUpdateCustomerFacingAgentRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ReceptionistsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.<a href="/src/api/resources/reception/resources/receptionists/client/Client.ts">activate</a>(agentId, { ...params }) -> ElevenLabs.ReceptionCustomerFacingAgentResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Re-activate a deactivated receptionist. Fails with `quota_exceeded` when the plan has no free receptionist slot.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.activate('agent_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ActivateReceptionistsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ReceptionistsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Rules

<details><summary><code>client.reception.receptionists.rules.<a href="/src/api/resources/reception/resources/receptionists/resources/rules/client/Client.ts">create</a>(agentId, { ...params }) -> ElevenLabs.AgentRule</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add a behavioral rule to the named receptionist.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.rules.create('agent_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  title: 'aliqua',
  description: 'est labo',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.ReceptionCreateAgentRuleRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.rules.<a href="/src/api/resources/reception/resources/receptionists/resources/rules/client/Client.ts">update</a>(agentId, ruleId, { ...params }) -> ElevenLabs.AgentRule</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replace an existing rule on the named receptionist. Send every field: an omitted `priority` resets to `strict`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.rules.update(
  'agent_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  'rule_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  {
    xiWorkspaceId: 'xi-workspace-id',
    title: 'culpa',
    description: 'nostrud',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**ruleId:** `string`— ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.ReceptionUpdateAgentRuleRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.rules.<a href="/src/api/resources/reception/resources/receptionists/resources/rules/client/Client.ts">delete</a>(agentId, ruleId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a rule from the named receptionist.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.rules.delete(
  'agent_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  'rule_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  {
    xiWorkspaceId: 'xi-workspace-id',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**ruleId:** `string`— ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.DeleteRulesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Conversations

<details><summary><code>client.reception.receptionists.conversations.<a href="/src/api/resources/reception/resources/receptionists/resources/conversations/client/Client.ts">list</a>(agentId, { ...params }) -> ElevenLabs.ReceptionConversationsPage</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Page through one receptionist's conversations, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.conversations.list('agent_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  cursor: 'cursor',
  pageSize: 30,
  callStartAfterUnix: 7,
  callStartBeforeUnix: 2,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.ListConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Procedures

<details><summary><code>client.reception.receptionists.procedures.<a href="/src/api/resources/reception/resources/receptionists/resources/procedures/client/Client.ts">list</a>(agentId, { ...params }) -> ElevenLabs.ReceptionProcedureResponse[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the procedures (SOPs) on the named receptionist, with the tools each one is missing.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.procedures.list('agent_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.ListProceduresRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.procedures.<a href="/src/api/resources/reception/resources/receptionists/resources/procedures/client/Client.ts">create</a>(agentId, { ...params }) -> ElevenLabs.ReceptionProcedure</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add a procedure (SOP) to the named receptionist.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.procedures.create('agent_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  name: 'aliquip',
  trigger: 'proident',
  body: "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.ReceptionCreateProcedureRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.procedures.<a href="/src/api/resources/reception/resources/receptionists/resources/procedures/client/Client.ts">update</a>(agentId, procedureId, { ...params }) -> ElevenLabs.ReceptionProcedure</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replace an existing procedure on the named receptionist. Send every field: an omitted `body` resets to empty.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.procedures.update(
  'agent_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  'agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  {
    xiWorkspaceId: 'xi-workspace-id',
    name: 'commodo',
    trigger: 'ea id eu ',
    body: "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**procedureId:** `string`— ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.ReceptionUpdateProcedureRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.procedures.<a href="/src/api/resources/reception/resources/receptionists/resources/procedures/client/Client.ts">delete</a>(agentId, procedureId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a procedure from the named receptionist.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.procedures.delete(
  'agent_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  'agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  {
    xiWorkspaceId: 'xi-workspace-id',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**procedureId:** `string`— ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.DeleteProceduresRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProceduresClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## TransferRules

<details><summary><code>client.reception.receptionists.transferRules.<a href="/src/api/resources/reception/resources/receptionists/resources/transferRules/client/Client.ts">create</a>(agentId, { ...params }) -> ElevenLabs.ReceptionTransferRule</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add a phone forwarding rule to the named receptionist.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.transferRules.create('agent_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  label: 'amet do exerc',
  phoneNumber: 'adipisicing ',
  condition: 'deserunt mag',
  postDialDigits: '6#W038W7',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.ReceptionCreateTransferRuleRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TransferRulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.transferRules.<a href="/src/api/resources/reception/resources/receptionists/resources/transferRules/client/Client.ts">update</a>(agentId, ruleId, { ...params }) -> ElevenLabs.ReceptionTransferRule</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replace an existing transfer rule on the named receptionist. Send every field: an omitted `post_dial_digits` clears it.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.transferRules.update(
  'agent_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  'transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  {
    xiWorkspaceId: 'xi-workspace-id',
    label: 'exercit',
    phoneNumber: 'magna quis',
    condition: 'cillum amet ',
    postDialDigits: '5W102',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**ruleId:** `string`— ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.ReceptionUpdateTransferRuleRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TransferRulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.receptionists.transferRules.<a href="/src/api/resources/reception/resources/receptionists/resources/transferRules/client/Client.ts">delete</a>(agentId, ruleId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a transfer rule from the named receptionist.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.receptionists.transferRules.delete(
  'agent_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  'transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  {
    xiWorkspaceId: 'xi-workspace-id',
  },
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**agentId:** `string`— ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.

</dd>
</dl>

<dl>
<dd>

**ruleId:** `string`— ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.receptionists.DeleteTransferRulesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TransferRulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Members

<details><summary><code>client.reception.team.members.<a href="/src/api/resources/reception/resources/team/resources/members/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionTeamMemberResponse[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the workspace's members, suspended members last.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.team.members.list({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.team.ListMembersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.team.members.<a href="/src/api/resources/reception/resources/team/resources/members/client/Client.ts">updateRole</a>(userId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Promote a member to admin or demote an admin to member.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.team.members.updateRole('user_id', {
  xiWorkspaceId: 'xi-workspace-id',
  role: 'workspace_admin',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**userId:** `string`— User ID of the member to update

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.team.BodySmbUpdateTeamMemberRole`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.team.members.<a href="/src/api/resources/reception/resources/team/resources/members/client/Client.ts">remove</a>(userId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove a member from the workspace. Their seat goes to a suspended member, if any.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.team.members.remove('user_id', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**userId:** `string`— User ID of the member to remove

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.team.RemoveMembersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Invites

<details><summary><code>client.reception.team.invites.<a href="/src/api/resources/reception/resources/team/resources/invites/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionTeamInviteResponse[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the workspace's pending invites.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.team.invites.list({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.team.ListInvitesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvitesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.team.invites.<a href="/src/api/resources/reception/resources/team/resources/invites/client/Client.ts">create</a>({ ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Email an invite to join the workspace. A pending invite takes a seat, so this is refused once members and invites reach the plan's team limit.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.team.invites.create({
  xiWorkspaceId: 'xi-workspace-id',
  body: {
    email: 'sam@example.com',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.team.CreateInvitesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvitesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.team.invites.<a href="/src/api/resources/reception/resources/team/resources/invites/client/Client.ts">cancel</a>({ ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancel a pending invite, freeing its seat.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.team.invites.cancel({
  xiWorkspaceId: 'xi-workspace-id',
  email: 'jane@example.com',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.team.BodySmbCancelTeamInvite`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvitesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Conversations

<details><summary><code>client.reception.conversations.<a href="/src/api/resources/reception/resources/conversations/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionConversationsPage</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Page through the workspace's receptionist conversations, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.conversations.list({
  xiWorkspaceId: 'xi-workspace-id',
  agentId: 'agent_id',
  cursor: 'cursor',
  pageSize: 30,
  callStartAfterUnix: 5,
  callStartBeforeUnix: 1,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.conversations.<a href="/src/api/resources/reception/resources/conversations/client/Client.ts">get</a>(conversationId, { ...params }) -> ElevenLabs.ReceptionConversationDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read one conversation with its transcript, and the messages and knowledge gaps it left.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.conversations.get('conversation_id', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— ID of the conversation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.conversations.<a href="/src/api/resources/reception/resources/conversations/client/Client.ts">getRecording</a>(conversationId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream the conversation's recording.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.conversations.getRecording('conversation_id', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**conversationId:** `string`— ID of the conversation.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetRecordingConversationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConversationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## PhoneNumbers

<details><summary><code>client.reception.phoneNumbers.<a href="/src/api/resources/reception/resources/phoneNumbers/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionPhoneAssignment[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the workspace's phone numbers and the receptionist each one rings. A number with no `customer_facing_agent_id` is held by the workspace but not attached to a receptionist yet.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.phoneNumbers.list({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListPhoneNumbersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.phoneNumbers.<a href="/src/api/resources/reception/resources/phoneNumbers/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ReceptionPhoneAssignment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Give a receptionist a phone number. A number the workspace already holds but has not attached is used first. Otherwise, in the US and Canada, a number with one of the requested `area_codes` is taken from the pool or bought, falling back to any number in the business's country. In countries that require paperwork, the number is issued right away but takes public calls only once the workspace's own registration is approved (see `accepts_public_calls`). Counts toward the plan's phone number limit, and free plans can take only a few new numbers a day. Returns 404 when no number is available and 403 `telephony_managed_by_reseller` when the reseller supplies the workspace's numbers from its own Twilio account or SIP trunk and none is free.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.phoneNumbers.create({
  xiWorkspaceId: 'xi-workspace-id',
  customerFacingAgentId: 'agent_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  idempotencyKey: 'idempotency_key',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.CreatePhoneAssignmentRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.phoneNumbers.<a href="/src/api/resources/reception/resources/phoneNumbers/client/Client.ts">update</a>(phoneAssignmentId, { ...params }) -> ElevenLabs.ReceptionPhoneAssignment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Move a phone number to a different receptionist in the same workspace, which answers its calls from then on. Returns 409 `phone_number_not_attached` for a number no receptionist answers yet (attach it with `POST /v1/reception/phone-numbers/assignments`).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.phoneNumbers.update('phone_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  customerFacingAgentId: 'agent_4801jx8k3m5n7p9q2r4s6t8v0w2y',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneAssignmentId:** `string`— ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReassignPhoneRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.phoneNumbers.<a href="/src/api/resources/reception/resources/phoneNumbers/client/Client.ts">delete</a>(phoneAssignmentId, { ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove a phone number from the workspace. A pool number goes back to the pool it came from. A number the business brought from its own Twilio account, or one issued in a country that requires paperwork, is released at Twilio and cannot be recovered. Returns 403 `telephony_managed_by_reseller` when the reseller supplies the workspace's numbers from its own Twilio account or SIP trunk.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.phoneNumbers.delete('phone_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**phoneAssignmentId:** `string`— ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.DeletePhoneNumbersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PhoneNumbersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Assets

<details><summary><code>client.reception.assets.<a href="/src/api/resources/reception/resources/assets/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionAssetResource[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the workspace's bookable assets, such as rooms or equipment.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.assets.list({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListAssetsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.assets.<a href="/src/api/resources/reception/resources/assets/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ReceptionAssetResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a bookable asset, such as a room or a piece of equipment.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.assets.create({
  xiWorkspaceId: 'xi-workspace-id',
  name: 'irure Duis',
  availableHours: {
    timezone: 'timezone',
  },
  photoUrl: 'https://male-coal.com/',
  locationId: 'location_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionCreateAssetRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.assets.<a href="/src/api/resources/reception/resources/assets/client/Client.ts">get</a>(assetId, { ...params }) -> ElevenLabs.ReceptionAssetResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get an asset by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.assets.get('asset_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**assetId:** `string`— ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetAssetsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.assets.<a href="/src/api/resources/reception/resources/assets/client/Client.ts">update</a>(assetId, { ...params }) -> ElevenLabs.ReceptionAssetResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an asset. Only the fields sent are changed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.assets.update('asset_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  availableHours: {
    timezone: 'timezone',
  },
  photoUrl: 'https://male-coal.com/',
  locationId: 'location_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**assetId:** `string`— ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionUpdateAssetRequestPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.assets.<a href="/src/api/resources/reception/resources/assets/client/Client.ts">delete</a>(assetId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an asset.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.assets.delete('asset_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**assetId:** `string`— ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.DeleteAssetsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Workspaces

<details><summary><code>client.reception.workspaces.<a href="/src/api/resources/reception/resources/workspaces/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ResellerWorkspacesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List workspaces attributed to the caller's reseller, with cursor-based pagination

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.list({
  cursor: 'cursor',
  pageSize: 50,
  search: 'search',
  sort: 'newest',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListWorkspacesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WorkspacesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.<a href="/src/api/resources/reception/resources/workspaces/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ProvisionResellerWorkspaceResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a workspace for one of your customers, optionally with a tier, a phone number and team invites.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.create({
  businessName: 'business_name',
  businessCountry: 'Lorem',
  language: 'ipsum non ',
  members: [
    {
      email: 'sam@example.com',
    },
  ],
  idempotencyKey: 'idempotency_key',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ReceptionProvisionResellerWorkspaceRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WorkspacesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.<a href="/src/api/resources/reception/resources/workspaces/client/Client.ts">update</a>(workspaceId, { ...params }) -> ElevenLabs.ResellerWorkspaceSummary</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a customer workspace. Only the fields sent are changed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.update('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateResellerWorkspaceRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WorkspacesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.<a href="/src/api/resources/reception/resources/workspaces/client/Client.ts">delete</a>(workspaceId) -> ElevenLabs.ResellerWorkspaceSoftDeleteResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete the workspace's Reception data, unassign its phone numbers, remove it from the reseller's workspace list, and block its members from Reception. Keeps its workspace identity records. Standard billing requires the workspace's subscription to end first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.delete('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WorkspacesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.<a href="/src/api/resources/reception/resources/workspaces/client/Client.ts">completeOnboarding</a>(workspaceId) -> ElevenLabs.ResellerWorkspaceOnboardingResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Finish setting up the workspace: create its receptionist and assistant from the business profile, reusing a receptionist from a setup already started, and connect your phone number, if you supply one. Safe to retry.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.completeOnboarding('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WorkspacesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Usage

<details><summary><code>client.reception.workspaces.usage.<a href="/src/api/resources/reception/resources/workspaces/resources/usage/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ResellerWorkspacesUsageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Usage per channel over the window for each workspace attributed to the caller's reseller, with cursor-based pagination; a workspace with no usage has empty totals. On an enterprise contract usage counts by when it was recorded, the same windows ElevenLabs bills from; otherwise by when the conversation started

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.usage.list({
  startUnix: 2,
  endUnix: 3,
  cursor: 'cursor',
  pageSize: 50,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.workspaces.ListUsageRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.usage.<a href="/src/api/resources/reception/resources/workspaces/resources/usage/client/Client.ts">get</a>(workspaceId, { ...params }) -> ElevenLabs.ResellerWorkspaceUsage</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Usage per channel for one workspace over the window

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.usage.get('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93', {
  startUnix: 9,
  endUnix: 7,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.workspaces.GetUsageRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## BillingPeriods

<details><summary><code>client.reception.workspaces.billingPeriods.<a href="/src/api/resources/reception/resources/workspaces/resources/billingPeriods/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionResellerWorkspacesBillingPeriodsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Closed billing periods for each workspace attributed to the caller's reseller: the tier's allowance and what was used against it, as of the close. With cursor-based pagination over workspaces

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.billingPeriods.list({
  periods: 2,
  endedAfterUnix: 8,
  cursor: 'cursor',
  pageSize: 50,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.workspaces.ListBillingPeriodsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BillingPeriodsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.billingPeriods.<a href="/src/api/resources/reception/resources/workspaces/resources/billingPeriods/client/Client.ts">get</a>(workspaceId, { ...params }) -> ElevenLabs.ReceptionResellerWorkspaceBillingPeriods</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Closed billing periods for one workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.billingPeriods.get('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93', {
  periods: 5,
  endedAfterUnix: 7,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.workspaces.GetBillingPeriodsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BillingPeriodsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Team

<details><summary><code>client.reception.workspaces.team.<a href="/src/api/resources/reception/resources/workspaces/resources/team/client/Client.ts">get</a>(workspaceId) -> ElevenLabs.ReceptionResellerWorkspaceTeamResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The workspace's members, pending invites and team cap.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.team.get('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TeamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.team.<a href="/src/api/resources/reception/resources/workspaces/resources/team/client/Client.ts">invite</a>(workspaceId, { ...params }) -> ElevenLabs.ReceptionResellerWorkspaceTeamResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Email an invite to join the workspace, within the plan's team limit. Returns the updated team.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.team.invite('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93', {
  email: 'sam@example.com',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.CreateTeamInviteRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TeamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.team.<a href="/src/api/resources/reception/resources/workspaces/resources/team/client/Client.ts">resendInvite</a>(workspaceId, { ...params }) -> ElevenLabs.ReceptionResellerWorkspaceTeamResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Email a pending invite again. Returns the updated team.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.team.resendInvite('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93', {
  email: 'email',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodySmbResellerResendWorkspaceInvite`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TeamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.team.<a href="/src/api/resources/reception/resources/workspaces/resources/team/client/Client.ts">revokeInvite</a>(workspaceId, { ...params }) -> ElevenLabs.ReceptionResellerWorkspaceTeamResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancel a pending invite, freeing its seat. Returns the updated team.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.team.revokeInvite('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93', {
  email: 'email',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodySmbResellerRevokeWorkspaceInvite`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TeamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.workspaces.team.<a href="/src/api/resources/reception/resources/workspaces/resources/team/client/Client.ts">removeMember</a>(workspaceId, userId) -> ElevenLabs.ReceptionResellerWorkspaceTeamResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Remove a member from the workspace. Their seat goes to a suspended member, if any. Returns the updated team.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.workspaces.team.removeMember('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93', 'user_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**userId:** `string`— User ID of the member to remove

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TeamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Services

<details><summary><code>client.reception.services.<a href="/src/api/resources/reception/resources/services/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionService[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all services for the current workspace with optional filters

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.services.list({
  xiWorkspaceId: 'xi-workspace-id',
  staffId: 'staff_id',
  assetId: 'asset_id',
  isActive: true,
  kind: 'classic',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListServicesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ServicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.services.<a href="/src/api/resources/reception/resources/services/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ReceptionService</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new service

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.services.create({
  xiWorkspaceId: 'xi-workspace-id',
  intakeQuestions: [
    {
      id: 'intakeq_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      label: 'dolore aliqua',
    },
  ],
  name: 'sunt ',
  variants: [
    {
      id: 'variant_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      durationMinutes: 60,
      price: 5.46,
    },
  ],
  bufferMinutes: 15,
  addOns: [
    {
      id: 'addon_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      name: 'cillum',
      addDurationMinutes: 10,
      addPrice: 5,
    },
  ],
  maxParticipants: 102,
  advanceBookingMinutes: 10080,
  travelMinutes: 15,
  promotions: [
    {
      id: 'promo_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      name: 'conse',
      variantId: 'variant_id',
      addOnId: 'add_on_id',
      promotionalPrice: 35,
      startDate: '2026-12-01',
      endDate: '2026-12-31',
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionCreateServiceRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ServicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.services.<a href="/src/api/resources/reception/resources/services/client/Client.ts">get</a>(serviceId, { ...params }) -> ElevenLabs.ReceptionService</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a specific service by ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.services.get('service_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceId:** `string`— ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetServicesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ServicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.services.<a href="/src/api/resources/reception/resources/services/client/Client.ts">update</a>(serviceId, { ...params }) -> ElevenLabs.ReceptionServiceUpdateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an existing service. Only the fields sent are changed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.services.update('service_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  intakeQuestions: [
    {
      id: 'intakeq_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      label: 'dolore aliqua',
    },
  ],
  variants: [
    {
      id: 'variant_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      durationMinutes: 60,
      price: 5.46,
    },
  ],
  bufferMinutes: 15,
  addOns: [
    {
      id: 'addon_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      name: 'cillum',
      addDurationMinutes: 10,
      addPrice: 5,
    },
  ],
  maxParticipants: 75,
  advanceBookingMinutes: 10080,
  travelMinutes: 15,
  promotions: [
    {
      id: 'promo_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      name: 'conse',
      variantId: 'variant_id',
      addOnId: 'add_on_id',
      promotionalPrice: 35,
      startDate: '2026-12-01',
      endDate: '2026-12-31',
    },
  ],
  durationMinutes: 31405,
  price: 6.93,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceId:** `string`— ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionUpdateServiceRequestPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ServicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.services.<a href="/src/api/resources/reception/resources/services/client/Client.ts">delete</a>(serviceId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a service

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.services.delete('service_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceId:** `string`— ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.DeleteServicesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ServicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.services.<a href="/src/api/resources/reception/resources/services/client/Client.ts">confirmUpdate</a>(serviceId, { ...params }) -> ElevenLabs.ReceptionServiceUpdateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Save a service update that changes the price of existing bookings. Optionally reprice future bookings.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.services.confirmUpdate('service_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  reprice: true,
  intakeQuestions: [
    {
      id: 'intakeq_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      label: 'dolore aliqua',
    },
  ],
  variants: [
    {
      id: 'variant_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      durationMinutes: 60,
      price: 5.46,
    },
  ],
  bufferMinutes: 15,
  addOns: [
    {
      id: 'addon_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      name: 'cillum',
      addDurationMinutes: 10,
      addPrice: 5,
    },
  ],
  maxParticipants: 43,
  advanceBookingMinutes: 10080,
  travelMinutes: 15,
  promotions: [
    {
      id: 'promo_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      name: 'conse',
      variantId: 'variant_id',
      addOnId: 'add_on_id',
      promotionalPrice: 35,
      startDate: '2026-12-01',
      endDate: '2026-12-31',
    },
  ],
  durationMinutes: 23063,
  price: 2.84,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceId:** `string`— ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionConfirmServiceUpdateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ServicesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Products

<details><summary><code>client.reception.products.<a href="/src/api/resources/reception/resources/products/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionProduct[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the workspace's products, optionally filtered by group or active state.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.products.list({
  xiWorkspaceId: 'xi-workspace-id',
  group: 'group',
  isActive: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListProductsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.products.<a href="/src/api/resources/reception/resources/products/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ReceptionProduct</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a product the receptionist can quote and take orders for. A product created with `track_quantity` starts with nothing on hand; add stock with the stock endpoints.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.products.create({
  xiWorkspaceId: 'xi-workspace-id',
  intakeQuestions: [
    {
      id: 'intakeq_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      label: 'dolore aliqua',
    },
  ],
  name: 'sunt et',
  price: 2.58,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionCreateProductRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.products.<a href="/src/api/resources/reception/resources/products/client/Client.ts">get</a>(productId, { ...params }) -> ElevenLabs.ReceptionProduct</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a product by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.products.get('product_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**productId:** `string`— ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetProductsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.products.<a href="/src/api/resources/reception/resources/products/client/Client.ts">update</a>(productId, { ...params }) -> ElevenLabs.ReceptionProduct</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a product's catalog fields. Only the fields sent are changed. On-hand quantities are not part of this call; use the stock endpoints.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.products.update('product_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  intakeQuestions: [
    {
      id: 'intakeq_4801jx8k3m5n7p9q2r4s6t8v0w2y',
      label: 'dolore aliqua',
    },
  ],
  price: 8.12,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**productId:** `string`— ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionUpdateProductRequestPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.products.<a href="/src/api/resources/reception/resources/products/client/Client.ts">delete</a>(productId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a product.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.products.delete('product_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**productId:** `string`— ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.DeleteProductsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Stock

<details><summary><code>client.reception.products.stock.<a href="/src/api/resources/reception/resources/products/resources/stock/client/Client.ts">set</a>(productId, { ...params }) -> ElevenLabs.ReceptionProduct</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Set the on-hand quantity of a counted product at one location. Rejected with a 409 if it changed since `expected_on_hand` was read.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.products.stock.set('product_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  locationId: 'location_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  onHand: 24,
  expectedOnHand: 25,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**productId:** `string`— ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.products.ReceptionUpdateProductStockRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `StockClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.products.stock.<a href="/src/api/resources/reception/resources/products/resources/stock/client/Client.ts">adjust</a>(productId, { ...params }) -> ElevenLabs.ReceptionProduct</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add to or subtract from the on-hand quantity of a counted product at one location, without overwriting orders taken at the same time.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.products.stock.adjust('product_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  locationId: 'location_4801jx8k3m5n7p9q2r4s6t8v0w2y',
  delta: -2,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**productId:** `string`— ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.products.ReceptionAdjustProductStockRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `StockClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Staff

<details><summary><code>client.reception.staff.<a href="/src/api/resources/reception/resources/staff/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionStaffResource[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all staff for the current workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.staff.list({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListStaffRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `StaffClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.staff.<a href="/src/api/resources/reception/resources/staff/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ReceptionStaffResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new staff member

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.staff.create({
  xiWorkspaceId: 'xi-workspace-id',
  name: 'commo',
  email: 'jane@example.com',
  photoUrl: 'https://male-coal.com/',
  locationId: 'location_id',
  workingHours: {
    timezone: 'timezone',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionCreateStaffRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `StaffClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.staff.<a href="/src/api/resources/reception/resources/staff/client/Client.ts">get</a>(staffId, { ...params }) -> ElevenLabs.ReceptionStaffResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a specific staff member by ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.staff.get('staff_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**staffId:** `string`— ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetStaffRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `StaffClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.staff.<a href="/src/api/resources/reception/resources/staff/client/Client.ts">update</a>(staffId, { ...params }) -> ElevenLabs.ReceptionStaffResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an existing staff member. Only the fields sent are changed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.staff.update('staff_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  email: 'jane@example.com',
  photoUrl: 'https://male-coal.com/',
  locationId: 'location_id',
  workingHours: {
    timezone: 'timezone',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**staffId:** `string`— ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionUpdateStaffRequestPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `StaffClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.staff.<a href="/src/api/resources/reception/resources/staff/client/Client.ts">delete</a>(staffId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a staff member

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.staff.delete('staff_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**staffId:** `string`— ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.DeleteStaffRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `StaffClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## PronunciationRules

<details><summary><code>client.reception.pronunciationRules.<a href="/src/api/resources/reception/resources/pronunciationRules/client/Client.ts">get</a>({ ...params }) -> ElevenLabs.ReceptionPronunciationRulesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get how the receptionists say this business's words on calls.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.pronunciationRules.get({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetPronunciationRulesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationRulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.pronunciationRules.<a href="/src/api/resources/reception/resources/pronunciationRules/client/Client.ts">set</a>({ ...params }) -> ElevenLabs.ReceptionPronunciationRulesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replace how the receptionists say this business's words on calls. Send the full list; an empty list clears the rules.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.pronunciationRules.set({
  xiWorkspaceId: 'xi-workspace-id',
  rules: [
    {
      word: 'est dolor',
      pronunciation: 'tempor',
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionSetPronunciationRulesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PronunciationRulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Holidays

<details><summary><code>client.reception.holidays.<a href="/src/api/resources/reception/resources/holidays/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.HolidayResponseModel[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all holidays/time-off entries for the current workspace with optional filters

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.holidays.list({
  xiWorkspaceId: 'xi-workspace-id',
  startUnix: 8,
  endUnix: 123,
  timeOffType: 'staff',
  resourceId: 'resource_id',
  locationId: 'location_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListHolidaysRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HolidaysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.holidays.<a href="/src/api/resources/reception/resources/holidays/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.HolidayResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new holiday

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.holidays.create({
  xiWorkspaceId: 'xi-workspace-id',
  name: 'Christmas Eve',
  startDate: {
    year: 2026,
    month: 12,
    day: 25,
  },
  endDate: {
    year: 2026,
    month: 12,
    day: 25,
  },
  overrideHours: [
    {
      startHour: 9,
      startMinute: 3,
      endHour: 17,
      endMinute: 30,
    },
  ],
  timeOffType: 'staff',
  resourceId: 'resource_id',
  locationId: 'location_id',
  reason: 'reason',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionCreateHolidayRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HolidaysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.holidays.<a href="/src/api/resources/reception/resources/holidays/client/Client.ts">get</a>(holidayId, { ...params }) -> ElevenLabs.HolidayResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a specific holiday by ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.holidays.get('holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**holidayId:** `string`— ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetHolidaysRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HolidaysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.holidays.<a href="/src/api/resources/reception/resources/holidays/client/Client.ts">update</a>(holidayId, { ...params }) -> ElevenLabs.HolidayResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an existing holiday. Only the fields sent are changed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.holidays.update('holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  name: 'Christmas Eve',
  startDate: {
    year: 2026,
    month: 12,
    day: 25,
  },
  endDate: {
    year: 2026,
    month: 12,
    day: 25,
  },
  overrideHours: [
    {
      startHour: 9,
      startMinute: 3,
      endHour: 17,
      endMinute: 30,
    },
  ],
  resourceId: 'resource_id',
  locationId: 'location_id',
  reason: 'reason',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**holidayId:** `string`— ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionUpdateHolidayRequestPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HolidaysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.holidays.<a href="/src/api/resources/reception/resources/holidays/client/Client.ts">delete</a>(holidayId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a holiday

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.holidays.delete('holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**holidayId:** `string`— ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.DeleteHolidaysRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `HolidaysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Locations

<details><summary><code>client.reception.locations.<a href="/src/api/resources/reception/resources/locations/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionLocationResponse[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List all business locations.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.locations.list({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListLocationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.locations.<a href="/src/api/resources/reception/resources/locations/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ReceptionLocationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add a new business location.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.locations.create({
  xiWorkspaceId: 'xi-workspace-id',
  name: 'veniam anim mol',
  operatingHours: {
    timezone: 'timezone',
  },
  maxConcurrentAppointments: 3,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionLocationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.locations.<a href="/src/api/resources/reception/resources/locations/client/Client.ts">get</a>(locationId, { ...params }) -> ElevenLabs.ReceptionLocationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a single location by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.locations.get('location_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**locationId:** `string`— ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetLocationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.locations.<a href="/src/api/resources/reception/resources/locations/client/Client.ts">update</a>(locationId, { ...params }) -> ElevenLabs.ReceptionLocationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an existing location. Only the fields sent are changed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.locations.update('location_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
  operatingHours: {
    timezone: 'timezone',
  },
  maxConcurrentAppointments: 3,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**locationId:** `string`— ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionLocationRequestPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.locations.<a href="/src/api/resources/reception/resources/locations/client/Client.ts">delete</a>(locationId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a location.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.locations.delete('location_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**locationId:** `string`— ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.DeleteLocationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LocationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## BusinessProfile

<details><summary><code>client.reception.businessProfile.<a href="/src/api/resources/reception/resources/businessProfile/client/Client.ts">get</a>({ ...params }) -> ElevenLabs.ReceptionAgentInfoResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the business profile the receptionists answer from, with the current time in the business's timezone.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.businessProfile.get({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetBusinessProfileRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BusinessProfileClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.businessProfile.<a href="/src/api/resources/reception/resources/businessProfile/client/Client.ts">update</a>({ ...params }) -> ElevenLabs.ReceptionAgentInfoResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update the business profile. Every receptionist is updated to match.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.businessProfile.update({
  xiWorkspaceId: 'xi-workspace-id',
  businessName: 'Bloom Salon',
  businessDescription: 'A hair salon offering cuts, color and styling.',
  timezone: 'America/New_York',
  operatingHours: {
    timezone: 'timezone',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ReceptionUpdateAgentInfoRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BusinessProfileClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## KnowledgeSources

<details><summary><code>client.reception.knowledgeSources.<a href="/src/api/resources/reception/resources/knowledgeSources/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ReceptionKnowledgeSource[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List all knowledge sources for the current workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.knowledgeSources.list({
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListKnowledgeSourcesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeSourcesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.knowledgeSources.<a href="/src/api/resources/reception/resources/knowledgeSources/client/Client.ts">upload</a>({ ...params }) -> ElevenLabs.ReceptionKnowledgeSource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upload a file as a knowledge source

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.knowledgeSources.upload({
  xiWorkspaceId: 'xi-workspace-id',
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.BodySmbUploadKnowledgeSource`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeSourcesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.knowledgeSources.<a href="/src/api/resources/reception/resources/knowledgeSources/client/Client.ts">get</a>(sourceId, { ...params }) -> ElevenLabs.ReceptionKnowledgeSource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a specific knowledge source by ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.knowledgeSources.get('ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**sourceId:** `string`— ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetKnowledgeSourcesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeSourcesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.knowledgeSources.<a href="/src/api/resources/reception/resources/knowledgeSources/client/Client.ts">delete</a>(sourceId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a knowledge source

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.knowledgeSources.delete('ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y', {
  xiWorkspaceId: 'xi-workspace-id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**sourceId:** `string`— ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.reception.DeleteKnowledgeSourcesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeSourcesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.knowledgeSources.<a href="/src/api/resources/reception/resources/knowledgeSources/client/Client.ts">addUrl</a>({ ...params }) -> ElevenLabs.ReceptionKnowledgeSource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Add a URL as a knowledge source

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.knowledgeSources.addUrl({
  xiWorkspaceId: 'xi-workspace-id',
  url: 'https://example.com',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.AddUrlRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeSourcesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Subscriptions

<details><summary><code>client.reception.subscriptions.<a href="/src/api/resources/reception/resources/subscriptions/client/Client.ts">assign</a>(workspaceId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Subscribe a reseller-attributed workspace to one of the reseller's tiers

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.subscriptions.assign('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93', {
  tierId: 'tier_id',
  idempotencyKey: 'idempotency_key',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AssignResellerTierRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.subscriptions.<a href="/src/api/resources/reception/resources/subscriptions/client/Client.ts">change</a>(workspaceId, { ...params }) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Move a reseller-attributed workspace between the reseller's tiers. Upgrades apply immediately; downgrades and lateral moves take effect at the end of the billing period.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.subscriptions.change('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93', {
  tierId: 'tier_id',
  idempotencyKey: 'idempotency_key',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.ChangeResellerTierRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.subscriptions.<a href="/src/api/resources/reception/resources/subscriptions/client/Client.ts">unassign</a>(workspaceId) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

End a reseller-attributed workspace's subscription at the end of the current billing period

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.subscriptions.unassign('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.subscriptions.<a href="/src/api/resources/reception/resources/subscriptions/client/Client.ts">restore</a>(workspaceId) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Undo a pending unassignment so the subscription renews normally

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.subscriptions.restore('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.subscriptions.<a href="/src/api/resources/reception/resources/subscriptions/client/Client.ts">cancelPendingDowngrade</a>(workspaceId) -> Record<string, string></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Drop a scheduled downgrade, leaving the workspace on its current tier

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.subscriptions.cancelPendingDowngrade('3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**workspaceId:** `string`— ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Tiers

<details><summary><code>client.reception.tiers.<a href="/src/api/resources/reception/resources/tiers/client/Client.ts">list</a>() -> ElevenLabs.ResellerTierResponse[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The tiers you can sell, cheapest first. The first is the trial. Retired tiers are left out.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.tiers.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `TiersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## EmailBranding

<details><summary><code>client.reception.emailBranding.<a href="/src/api/resources/reception/resources/emailBranding/client/Client.ts">get</a>() -> ElevenLabs.ResellerEmailBranding</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The language and colors of the emails sent for you

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.emailBranding.get();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `EmailBrandingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.emailBranding.<a href="/src/api/resources/reception/resources/emailBranding/client/Client.ts">update</a>({ ...params }) -> ElevenLabs.ResellerEmailBranding</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update the language and colors of the emails sent for you. Fields left out keep their stored values; send null to clear a color. The support email has its own route (PUT /reseller/support-email). Refused while branding is off, when every email is Reception's, in English.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.emailBranding.update();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ResellerEmailBrandingUpdate`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EmailBrandingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## WelcomeEmail

<details><summary><code>client.reception.welcomeEmail.<a href="/src/api/resources/reception/resources/welcomeEmail/client/Client.ts">get</a>({ ...params }) -> ElevenLabs.ResellerWelcomeEmailResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The welcome email sent to businesses you create for `language` (the current email language when left out), and whether it is the default

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.welcomeEmail.get({
  language: 'en',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.GetWelcomeEmailRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WelcomeEmailClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.welcomeEmail.<a href="/src/api/resources/reception/resources/welcomeEmail/client/Client.ts">update</a>({ ...params }) -> ElevenLabs.ResellerWelcomeEmailResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replace the welcome email sent to businesses you create, for `language` (the current email language when left out). Each language keeps its own text.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.welcomeEmail.update({
  language: 'en',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ResellerWelcomeCopyRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WelcomeEmailClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.welcomeEmail.<a href="/src/api/resources/reception/resources/welcomeEmail/client/Client.ts">reset</a>({ ...params }) -> ElevenLabs.ResellerWelcomeEmailResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Go back to the default welcome email for `language` (the current email language when left out)

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.welcomeEmail.reset({
  language: 'en',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ResetWelcomeEmailRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WelcomeEmailClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Billing

<details><summary><code>client.reception.billing.<a href="/src/api/resources/reception/resources/billing/client/Client.ts">listInvoices</a>({ ...params }) -> ElevenLabs.ResellerInvoicesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the invoices charged to the reseller's card, newest first, one per workspace invoice

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.billing.listInvoices({
  cursor: 'cursor',
  pageSize: 25,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListInvoicesBillingRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BillingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.billing.<a href="/src/api/resources/reception/resources/billing/client/Client.ts">getInvoice</a>(invoiceId) -> ElevenLabs.ResellerInvoiceDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get one invoice charged to the reseller's card, broken down into the workspace invoice's lines

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.billing.getInvoice('in_1QzX8vLkdIwHu7ix3Bv0Wy2d');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**invoiceId:** `string`— ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BillingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.billing.<a href="/src/api/resources/reception/resources/billing/client/Client.ts">listUpcomingPayments</a>() -> ElevenLabs.ResellerUpcomingPaymentsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the next workspace renewals the reseller's card will be charged for, soonest first

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.billing.listUpcomingPayments();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `BillingClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## BulkOperations

<details><summary><code>client.reception.bulkOperations.<a href="/src/api/resources/reception/resources/bulkOperations/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.BulkOperationsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The reseller's bulk operations, newest first, without their rows.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.bulkOperations.list({
  cursor: 'cursor',
  pageSize: 20,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.reception.ListBulkOperationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BulkOperationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.bulkOperations.<a href="/src/api/resources/reception/resources/bulkOperations/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.BulkOperationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Run one operation over up to 250 rows. Every row is checked first; then the batch runs in the background. Poll it for each row's outcome. `provision_workspace` rows take the body of `POST /v1/reception/reseller/workspaces`, without `idempotency_key`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.bulkOperations.create({
  operation: 'operation',
  idempotencyKey: 'idempotency_key',
  rows: [
    {
      rows: [],
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateBulkOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BulkOperationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.reception.bulkOperations.<a href="/src/api/resources/reception/resources/bulkOperations/client/Client.ts">get</a>(batchId) -> ElevenLabs.BulkOperationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

A bulk operation's status and every row's outcome.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reception.bulkOperations.get('batch_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**batchId:** `string`— ID of the bulk operation.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BulkOperationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## ApiKeys

<details><summary><code>client.workspaces.apiKeys.<a href="/src/api/resources/workspaces/resources/apiKeys/client/Client.ts">disable</a>({ ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Disable the API key used to authenticate this request. Requires the query parameter `api_key_name=self` as an explicit confirmation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspaces.apiKeys.disable({
  apiKeyName: 'self',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.workspaces.DisableApiKeysRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ApiKeysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## ServiceAccounts

<details><summary><code>client.serviceAccounts.<a href="/src/api/resources/serviceAccounts/client/Client.ts">list</a>() -> ElevenLabs.WorkspaceServiceAccountListResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List all service accounts in the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.serviceAccounts.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `ServiceAccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.serviceAccounts.<a href="/src/api/resources/serviceAccounts/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.WorkspaceCreateServiceAccountResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new service account in the workspace. By default, a workspace can have up to 20 service accounts. Enterprise customers may request an increase to this limit.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.serviceAccounts.create({
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateServiceAccountV1ServiceAccountsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ServiceAccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## ApiKeys

<details><summary><code>client.serviceAccounts.apiKeys.<a href="/src/api/resources/serviceAccounts/resources/apiKeys/client/Client.ts">list</a>(serviceAccountUserId) -> ElevenLabs.WorkspaceApiKeyListResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all API keys for a service account

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.serviceAccounts.apiKeys.list('service_account_user_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceAccountUserId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ApiKeysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.serviceAccounts.apiKeys.<a href="/src/api/resources/serviceAccounts/resources/apiKeys/client/Client.ts">create</a>(serviceAccountUserId, { ...params }) -> ElevenLabs.WorkspaceCreateApiKeyResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new API key for a service account

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.serviceAccounts.apiKeys.create('service_account_user_id', {
  name: 'name',
  permissions: ['text_to_speech'],
  expiresAtUnix: 6,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceAccountUserId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ApiKeysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.serviceAccounts.apiKeys.<a href="/src/api/resources/serviceAccounts/resources/apiKeys/client/Client.ts">update</a>(serviceAccountUserId, apiKeyId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an existing API key for a service account

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.serviceAccounts.apiKeys.update('service_account_user_id', 'api_key_id', {
  name: 'name',
  expiresAtUnix: 1,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceAccountUserId:** `string`

</dd>
</dl>

<dl>
<dd>

**apiKeyId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ApiKeysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.serviceAccounts.apiKeys.<a href="/src/api/resources/serviceAccounts/resources/apiKeys/client/Client.ts">delete</a>(serviceAccountUserId, apiKeyId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an existing API key for a service account

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.serviceAccounts.apiKeys.delete('service_account_user_id', 'api_key_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceAccountUserId:** `string`

</dd>
</dl>

<dl>
<dd>

**apiKeyId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ApiKeysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.serviceAccounts.apiKeys.<a href="/src/api/resources/serviceAccounts/resources/apiKeys/client/Client.ts">disable</a>(serviceAccountUserId, apiKeyId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Disable an existing API key for a service account without changing its other settings. This stays available after a workspace downgrades off a plan that includes service accounts. Turning the key back on still requires that plan.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.serviceAccounts.apiKeys.disable('service_account_user_id', 'api_key_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**serviceAccountUserId:** `string`

</dd>
</dl>

<dl>
<dd>

**apiKeyId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ApiKeysClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Workspace

<details><summary><code>client.workspace.<a href="/src/api/resources/workspace/client/Client.ts">setThirdPartyDisablingPolicy</a>({ ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Set the workspace-wide Third-Party Disabling policy. When set, it forces, for every API key in the workspace, whether the holder of a key (potentially a third party who found it) may disable it via the self-disable endpoint or when it leaks publicly — overriding each key's own setting. Pass `true` to allow it for all keys, `false` to forbid it for all keys, or `null` to clear the override so per-key values and the plan default apply again. Workspace admins only.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.setThirdPartyDisablingPolicy();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WorkspaceClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## AuditLogs

<details><summary><code>client.workspace.auditLogs.<a href="/src/api/resources/workspace/resources/auditLogs/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.WorkspaceAuditLogsPageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the audit log for the workspace. Requires enterprise tier and the audit_log_read permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.auditLogs.list({
  limit: 50,
  cursor: 'cursor',
  timeFromUnixMs: 9,
  timeToUnixMs: 10,
  actorUid: 'actor_uid',
  className: 'Account Change',
  activityName: 'Account Security Change',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.workspace.ListAuditLogsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AuditLogsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## AuthConnections

<details><summary><code>client.workspace.authConnections.<a href="/src/api/resources/workspace/resources/authConnections/client/Client.ts">list</a>() -> ElevenLabs.ListAuthConnectionsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all auth connections for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.authConnections.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `AuthConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.authConnections.<a href="/src/api/resources/workspace/resources/authConnections/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreateAuthConnectionsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new OAuth2 auth connection for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.authConnections.create({
  name: 'name',
  provider: 'provider',
  clientId: 'client_id',
  tokenUrl: 'token_url',
  clientSecret: 'client_secret',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateAuthConnectionsRequestBody`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AuthConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.authConnections.<a href="/src/api/resources/workspace/resources/authConnections/client/Client.ts">update</a>(authConnectionId, { ...params }) -> ElevenLabs.UpdateAuthConnectionsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update an auth connection

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.authConnections.update('auth_connection_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**authConnectionId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateAuthConnectionsRequestBody`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AuthConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.authConnections.<a href="/src/api/resources/workspace/resources/authConnections/client/Client.ts">delete</a>(authConnectionId) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an auth connection

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.authConnections.delete('auth_connection_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**authConnectionId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AuthConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Groups

<details><summary><code>client.workspace.groups.<a href="/src/api/resources/workspace/resources/groups/client/Client.ts">list</a>() -> Record<string, ElevenLabs.WorkspaceGroupResponseModel></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get all groups in the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.groups.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `GroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.groups.<a href="/src/api/resources/workspace/resources/groups/client/Client.ts">search</a>({ ...params }) -> ElevenLabs.WorkspaceGroupByNameResponseModel[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Searches for user groups in the workspace. Multiple or no groups may be returned.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.groups.search({
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.workspace.SearchGroupsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.groups.<a href="/src/api/resources/workspace/resources/groups/client/Client.ts">updateUsageLimit</a>(groupId, { ...params }) -> ElevenLabs.UpdateWorkspaceGroupUsageLimitResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sets the monthly credit usage limit of a billing group, or removes it with `unlimited`. Requires admin access.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.groups.updateUsageLimit('group_id', {
  usageLimit: 123,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**groupId:** `string`— The ID of the target group.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateWorkspaceGroupUsageLimitRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Members

<details><summary><code>client.workspace.groups.members.<a href="/src/api/resources/workspace/resources/groups/resources/members/client/Client.ts">remove</a>(groupId, { ...params }) -> ElevenLabs.DeleteWorkspaceGroupMemberResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes a member from the specified group. Requires `group_members_manage` permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.groups.members.remove('group_id', {
  email: 'email',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**groupId:** `string`— The ID of the target group.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.groups.members.<a href="/src/api/resources/workspace/resources/groups/resources/members/client/Client.ts">add</a>(groupId, { ...params }) -> ElevenLabs.AddWorkspaceGroupMemberResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds a member of your workspace to the specified group. Requires `group_members_manage` permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.groups.members.add('group_id', {
  email: 'email',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**groupId:** `string`— The ID of the target group.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.AddMemberToGroupRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Members

<details><summary><code>client.workspace.members.<a href="/src/api/resources/workspace/resources/members/client/Client.ts">list</a>() -> ElevenLabs.WorkspaceMemberResponseModel[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets a list of all members of the workspace, including locked members. Service accounts are excluded. Requires the workspace_members_read permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.members.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.members.<a href="/src/api/resources/workspace/resources/members/client/Client.ts">update</a>({ ...params }) -> ElevenLabs.UpdateWorkspaceMemberResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates attributes of a workspace member. Apart from the email identifier, all parameters will remain unchanged unless specified. This endpoint may only be called by workspace administrators.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.members.update({
  email: 'email',
  workspaceRole: 'workspace_admin',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.UpdateMemberRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.members.<a href="/src/api/resources/workspace/resources/members/client/Client.ts">getUsageLimit</a>(userId) -> ElevenLabs.GetMemberUsageLimitResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the monthly credit usage limit of a workspace member or service account. Limited to workspace administrators and to service accounts with the `usage_limits_manage` workspace permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.members.getUsageLimit('user_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**userId:** `string`— User ID of the target user.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.members.<a href="/src/api/resources/workspace/resources/members/client/Client.ts">updateUsageLimit</a>(userId, { ...params }) -> ElevenLabs.UpdateMemberUsageLimitResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sets or clears the monthly credit usage limit of a workspace member or service account. Limited to workspace administrators and to service accounts with the `usage_limits_manage` workspace permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.members.updateUsageLimit('user_id', {
  usageLimit: 1,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**userId:** `string`— User ID of the target user.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateMemberUsageLimitRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MembersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Invites

<details><summary><code>client.workspace.invites.<a href="/src/api/resources/workspace/resources/invites/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AddWorkspaceInviteResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sends an email invitation to join your workspace to the provided email. If the user doesn't have an account they will be prompted to create one. If the user accepts this invite they will be added as a user to your workspace and your subscription using one of your seats. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission. If the user is already in the workspace a 400 error will be returned.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.invites.create({
  email: 'john.doe@testmail.com',
  workspacePermission: 'workspace_permission',
  seatType: 'workspace_admin',
  usageLimit: 9,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.InviteUserRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvitesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.invites.<a href="/src/api/resources/workspace/resources/invites/client/Client.ts">createBatch</a>({ ...params }) -> ElevenLabs.AddWorkspaceInviteResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sends email invitations to join your workspace to the provided emails. Requires all email addresses to be part of a verified domain. If the users don't have an account they will be prompted to create one. If the users accept these invites they will be added as users to your workspace and your subscription using one of your seats. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.invites.createBatch({
  emails: ['emails'],
  seatType: 'workspace_admin',
  usageLimit: 8,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvitesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.invites.<a href="/src/api/resources/workspace/resources/invites/client/Client.ts">delete</a>({ ...params }) -> ElevenLabs.DeleteWorkspaceInviteResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Invalidates an existing email invitation. The invitation will still show up in the inbox it has been delivered to, but activating it to join the workspace won't work. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.invites.delete({
  email: 'john.doe@testmail.com',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyDeleteExistingInvitationV1WorkspaceInvitesDelete`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `InvitesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Resources

<details><summary><code>client.workspace.resources.<a href="/src/api/resources/workspace/resources/resources/client/Client.ts">get</a>(resourceId, { ...params }) -> ElevenLabs.ResourceMetadataResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets the metadata of a resource by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.resources.get('resource_id', {
  resourceType: 'voice',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**resourceId:** `string`— The ID of the target resource.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.workspace.GetResourcesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ResourcesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.resources.<a href="/src/api/resources/workspace/resources/resources/client/Client.ts">share</a>(resourceId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Grants a role (one of 'admin', 'editor', 'commenter', or 'viewer') on a workspace resource to a user, group, or workspace (service account) API key. This overrides any existing role the target has on the resource. To target a user or service account, pass only the user email; the user must be in your workspace. To target a group, pass only the group id. To target a workspace (service account) API key, pass the api key id; the resource will be shared with the service account associated with that key. You must have admin access to the resource to share it.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.resources.share('resource_id', {
  role: 'admin',
  resourceType: 'voice',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**resourceId:** `string`— The ID of the target resource.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ResourcesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.resources.<a href="/src/api/resources/workspace/resources/resources/client/Client.ts">unshare</a>(resourceId, { ...params }) -> any</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes any existing role on a workspace resource from a user, group, or workspace (service account) API key. To target a user or service account, pass only the user email; the user must be in your workspace. To target a group, pass only the group id. To target a workspace (service account) API key, pass the api key id; the resource will be unshared from the service account associated with that key. You must have admin access to the resource to unshare it. You cannot remove permissions from the user who created the resource.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.resources.unshare('resource_id', {
  resourceType: 'voice',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**resourceId:** `string`— The ID of the target resource.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ResourcesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Usage

<details><summary><code>client.workspace.usage.<a href="/src/api/resources/workspace/resources/usage/client/Client.ts">getUsageByProductOverTime</a>({ ...params }) -> ElevenLabs.WorkspaceAnalyticsQueryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns credit usage broken down by product type over time, for workspaces billed in credits. The response is a tabular structure with columns, column_types, column_units, and rows. Some id columns also get a display-name column, such as user_label or voice_name, appended after the existing columns. For workspaces billed by cost, ranges that reach the date the workspace moved to cost billing return an error; use /v1/workspace/analytics/usage instead.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.usage.getUsageByProductOverTime({
  startTime: 885182649610758.1,
  endTime: 5302888803934916,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.workspace.usage.<a href="/src/api/resources/workspace/resources/usage/client/Client.ts">getUsage</a>({ ...params }) -> ElevenLabs.WorkspaceAnalyticsQueryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the base cost of the workspace's usage over time, bucketed by UTC day. The response is a tabular structure with columns, column_types, column_units, and rows, with one row per group and bucket. `total_cost` is the base cost in the workspace's currency (excluding overage surcharges) and `total_charge_count` is the billed quantity. Usage can be grouped or filtered by at most two of `user_id`, `hashed_xi_api_key`, `region`, `reporting_workspace_id`, `billing_group_id`, `product_type`, `surface` and `actor`, and grouping by two of them requires an `eq` or `in` filter on one. `model`, `request_source`, `fiat_charge_type` and `fiat_currency` can always be added. Some id columns also get a display-name column, such as user_label, appended after the existing columns.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.usage.getUsage({
  startTime: 7849761095092204,
  endTime: 5413089522349714,
  intervalSeconds: 983808674812800,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsageClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Requests

<details><summary><code>client.workspace.analytics.requests.<a href="/src/api/resources/workspace/resources/analytics/resources/requests/client/Client.ts">get</a>({ ...params }) -> ElevenLabs.WorkspaceAnalyticsQueryResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a list of API requests. Supports filtering by time range, column filters, and search terms. At least one of start_time or end_time must be provided. An optional sort parameter controls timestamp ordering. Results are ordered by timestamp. Descending if end_time is used, ascending if start_time is used. The response is a tabular structure with columns, column_types, column_units, and rows.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workspace.analytics.requests.get();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RequestsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Webhooks

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.WorkspaceWebhookListResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List all webhooks for a workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.list({
  includeUsages: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListWebhooksRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.WorkspaceCreateWebhookResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new webhook for the workspace with the specified authentication type.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.create({
  settings: {
    authType: 'hmac',
    name: 'name',
    webhookUrl: 'webhook_url',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">update</a>(webhookId, { ...params }) -> ElevenLabs.PatchWorkspaceWebhookResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update the specified workspace webhook

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.update('G007vmtq9uWYl7SUW9zGS8GZZa1K', {
  isDisabled: true,
  name: 'My Callback Webhook',
  retryEnabled: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**webhookId:** `string`— The unique ID for the webhook

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">delete</a>(webhookId) -> ElevenLabs.DeleteWorkspaceWebhookResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete the specified workspace webhook

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.delete('G007vmtq9uWYl7SUW9zGS8GZZa1K');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**webhookId:** `string`— The unique ID for the webhook

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">test</a>(webhookId, { ...params }) -> ElevenLabs.WebhookSendResultResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sends a sample event of the given type to the webhook once and returns the endpoint's status code, response time, content type and response size. Test events are signed like real ones, are never retried, and share a limit of 10 per webhook per minute with redeliveries.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.test('webhook_id', {
  webhookType: 'project_conversion_status',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**webhookId:** `string`— The ID of the webhook.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodySendTestWebhookEventV1WorkspaceWebhooksWebhookIdTestPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">redeliver</a>(webhookId, deliveryId) -> ElevenLabs.WebhookSendResultResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sends a stored delivery again, once, with the same delivery ID, a new signature and an ElevenLabs-Webhook-Redelivery header. A retry that is already scheduled is still sent. Redelivering needs permission to manage webhooks and a web session, and the delivery's payload must be stored. Redeliveries and test events share a limit of 10 per webhook per minute.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.redeliver('webhook_id', 'delivery_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**webhookId:** `string`— The ID of the webhook.

</dd>
</dl>

<dl>
<dd>

**deliveryId:** `string`— The ID of the delivery to send again.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## SingleUse

<details><summary><code>client.tokens.singleUse.<a href="/src/api/resources/tokens/resources/singleUse/client/Client.ts">create</a>(tokenType, { ...params }) -> ElevenLabs.SingleUseTokenResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Generate a time limited single-use token with embedded authentication for frontend clients.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tokens.singleUse.create('realtime_scribe', {
  maxSessionDurationSeconds: 4,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**tokenType:** `ElevenLabs.SingleUseTokenType`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.tokens.CreateSingleUseRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SingleUseClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## ForcedAlignment

<details><summary><code>client.forcedAlignment.<a href="/src/api/resources/forcedAlignment/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.ForcedAlignmentResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Force align an audio file to text. Use this endpoint to get the timing information for each character and word in an audio file based on a provided text transcript.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.forcedAlignment.create({
  file: new ArrayBuffer(0),
  text: 'text',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateForcedAlignmentV1ForcedAlignmentPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ForcedAlignmentClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Tags

<details><summary><code>client.customerSupport.tags.<a href="/src/api/resources/customerSupport/resources/tags/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.PaginatedResultTicketTagResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List active ticket tags for the workspace, newest first. Requires support read permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.tags.list({
  ids: ['ids'],
  includeArchived: true,
  pageSize: 100,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.customerSupport.ListTagsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.tags.<a href="/src/api/resources/customerSupport/resources/tags/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.TicketTagResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a ticket tag for the workspace. Requires support write permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.tags.create({
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateTicketTagRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.tags.<a href="/src/api/resources/customerSupport/resources/tags/client/Client.ts">update</a>(tagId, { ...params }) -> ElevenLabs.TicketTagResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a ticket tag. Requires support write permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.tags.update('tag_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**tagId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateTicketTagRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TagsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Requesters

<details><summary><code>client.customerSupport.requesters.<a href="/src/api/resources/customerSupport/resources/requesters/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.PaginatedResultTicketRequesterResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List active Agents Users for the workspace as support requesters. Requires support read permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.requesters.list({
  ids: ['ids'],
  pageSize: 100,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.customerSupport.ListRequestersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RequestersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.requesters.<a href="/src/api/resources/customerSupport/resources/requesters/client/Client.ts">syncSlack</a>({ ...params }) -> ElevenLabs.SyncSlackRequestersResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Import the members of a connected Slack workspace as support requesters. Requires support write permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.requesters.syncSlack({
  integrationConnectionId: 'integration_connection_id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.SyncSlackRequestersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RequestersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## SlaPolicies

<details><summary><code>client.customerSupport.slaPolicies.<a href="/src/api/resources/customerSupport/resources/slaPolicies/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.PaginatedResultTicketSlaPolicyResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List ticket SLA policies for the workspace, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.slaPolicies.list({
  includeArchived: true,
  pageSize: 100,
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.customerSupport.ListSlaPoliciesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SlaPoliciesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.slaPolicies.<a href="/src/api/resources/customerSupport/resources/slaPolicies/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.TicketSlaPolicyResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a ticket SLA policy for the workspace. Requires support write permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.slaPolicies.create({
  name: 'name',
  targets: [
    {
      metric: 'first_response',
      durationSecs: 2,
    },
  ],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateTicketSlaPolicyRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SlaPoliciesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.slaPolicies.<a href="/src/api/resources/customerSupport/resources/slaPolicies/client/Client.ts">get</a>(policyId) -> ElevenLabs.TicketSlaPolicyResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a ticket SLA policy for the workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.slaPolicies.get('policy_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**policyId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SlaPoliciesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.slaPolicies.<a href="/src/api/resources/customerSupport/resources/slaPolicies/client/Client.ts">update</a>(policyId, { ...params }) -> ElevenLabs.TicketSlaPolicyResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a ticket SLA policy, including archiving or restoring it. Requires support write permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.slaPolicies.update('policy_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**policyId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateTicketSlaPolicyRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SlaPoliciesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Tickets

<details><summary><code>client.customerSupport.tickets.<a href="/src/api/resources/customerSupport/resources/tickets/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.PaginatedResultTicketListItemResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List tickets

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.tickets.list({
  pageSize: 30,
  cursor: 'cursor',
  search: 'search',
  status: ['open'],
  priority: ['low'],
  slaStatus: ['overdue'],
  deadlineStatus: ['overdue'],
  requesterUserId: ['requester_user_id'],
  assigneeId: ['assignee_id'],
  tagIds: ['tag_ids'],
  unassigned: true,
  sortBy: 'updated_at',
  sortDirection: 'asc',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.customerSupport.ListTicketsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.tickets.<a href="/src/api/resources/customerSupport/resources/tickets/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.GetTicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create ticket

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.tickets.create({
  requester: {
    value: 'value',
  },
  author: {},
  subject: 'subject',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateTicketRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.tickets.<a href="/src/api/resources/customerSupport/resources/tickets/client/Client.ts">createMessage</a>(ticketId, { ...params }) -> ElevenLabs.CreateTicketMessageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create ticket message

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.tickets.createMessage('ticket_id', {
  author: {},
  body: 'body',
  visibility: 'public',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**ticketId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.CreateTicketMessageRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.tickets.<a href="/src/api/resources/customerSupport/resources/tickets/client/Client.ts">get</a>(ticketId) -> ElevenLabs.GetTicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get ticket

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.tickets.get('ticket_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**ticketId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.customerSupport.tickets.<a href="/src/api/resources/customerSupport/resources/tickets/client/Client.ts">update</a>(ticketId, { ...params }) -> ElevenLabs.GetTicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update ticket

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerSupport.tickets.update('ticket_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**ticketId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateTicketRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## SpeechEngine

<details><summary><code>client.speechEngine.<a href="/src/api/resources/speechEngine/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ListSpeechEnginesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns a paginated list of Speech Engine resources.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechEngine.list({
  pageSize: 30,
  search: 'search',
  sortDirection: 'asc',
  sortBy: 'name',
  cursor: 'cursor',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListSpeechEngineRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechEngineClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.speechEngine.<a href="/src/api/resources/speechEngine/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.SpeechEngineResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new Speech Engine resource

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechEngine.create({
  speechEngine: {
    wsUrl: 'ws_url',
  },
  asr: {},
  tts: {},
  turn: {},
  vad: {},
  conversation: {},
  privacy: {},
  callLimits: {},
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateSpeechEngineRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechEngineClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.speechEngine.<a href="/src/api/resources/speechEngine/client/Client.ts">get</a>(speechEngineId) -> ElevenLabs.SpeechEngineResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve a Speech Engine resource

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechEngine.get('seng_3701k3ttaq12ewp8b7qv5rfyszkz');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**speechEngineId:** `string`— The speech engine ID (accepts seng* or agent* prefix)

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechEngineClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.speechEngine.<a href="/src/api/resources/speechEngine/client/Client.ts">update</a>(speechEngineId, { ...params }) -> ElevenLabs.SpeechEngineResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a Speech Engine resource (partial update)

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechEngine.update('seng_3701k3ttaq12ewp8b7qv5rfyszkz', {
  asr: {},
  tts: {},
  turn: {},
  vad: {},
  conversation: {},
  privacy: {},
  callLimits: {},
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**speechEngineId:** `string`— The speech engine ID (accepts seng* or agent* prefix)

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateSpeechEngineRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechEngineClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.speechEngine.<a href="/src/api/resources/speechEngine/client/Client.ts">delete</a>(speechEngineId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a Speech Engine resource

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechEngine.delete('seng_3701k3ttaq12ewp8b7qv5rfyszkz');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**speechEngineId:** `string`— The speech engine ID (accepts seng* or agent* prefix)

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechEngineClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.speechEngine.<a href="/src/api/resources/speechEngine/client/Client.ts">duplicate</a>(speechEngineId, { ...params }) -> ElevenLabs.SpeechEngineResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new Speech Engine resource by duplicating an existing one

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.speechEngine.duplicate('seng_3701k3ttaq12ewp8b7qv5rfyszkz');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**speechEngineId:** `string`— The speech engine ID (accepts seng* or agent* prefix)

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.DuplicateSpeechEngineRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SpeechEngineClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## EnvironmentVariables

<details><summary><code>client.environmentVariables.<a href="/src/api/resources/environmentVariables/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.EnvironmentVariablesListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List all environment variables for the workspace with optional filtering

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environmentVariables.list({
  cursor: 'cursor',
  pageSize: 100,
  label: 'label',
  environment: 'environment',
  type: 'string',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListEnvironmentVariablesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentVariablesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.environmentVariables.<a href="/src/api/resources/environmentVariables/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.EnvironmentVariableResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new environment variable for the workspace

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environmentVariables.create({
  type: 'string',
  label: 'label',
  values: {
    values: 'values',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateEnvironmentVariablesRequestBody`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentVariablesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.environmentVariables.<a href="/src/api/resources/environmentVariables/client/Client.ts">get</a>(envVarId) -> ElevenLabs.EnvironmentVariableResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a specific environment variable by ID

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environmentVariables.get('env_var_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**envVarId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentVariablesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.environmentVariables.<a href="/src/api/resources/environmentVariables/client/Client.ts">update</a>(envVarId, { ...params }) -> ElevenLabs.EnvironmentVariableResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replace an environment variable's values. Use null to remove its value for an environment (except production); delete an environment with DELETE /v1/convai/environments/{environment}.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environmentVariables.update('env_var_id', {
  values: {
    values: 'Ut voluptate ',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**envVarId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateEnvironmentVariableRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentVariablesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.environmentVariables.<a href="/src/api/resources/environmentVariables/client/Client.ts">delete</a>(envVarId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an environment variable and its values in all environments. The delete is rejected while the latest version of an unarchived agent branch, a tool, an MCP server or the workspace conversation initiation webhook uses the variable. Archived branches and earlier versions are not checked.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environmentVariables.delete('env_var_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**envVarId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentVariablesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Environments

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">list</a>() -> ElevenLabs.EnvironmentsListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the workspace environments, including 'production'.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.list();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.EnvironmentResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a workspace environment. Variables without a value for it fall back to their production value.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.create({
  name: 'name',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateEnvironmentRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">delete</a>(environment) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a workspace environment and remove its values from all environment variables. 'production' cannot be deleted.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.delete('environment');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**environment:** `string`— Name of the environment to delete, e.g. 'staging'.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Music

<details><summary><code>client.music.<a href="/src/api/resources/music/client/Client.ts">videoToMusic</a>({ ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Generate background music from one or more video files. Videos are combined in order. Optional description and style tags influence the generated music.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.videoToMusic({
  outputFormat: 'mp3_22050_32',
  enableLogging: true,
  videos: [new ArrayBuffer(0)],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyVideoToMusicV1MusicVideoToMusicPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MusicClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.<a href="/src/api/resources/music/client/Client.ts">compose</a>({ ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Compose a song from a prompt or a composition plan.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.compose({
  outputFormat: 'auto',
  enableLogging: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyComposeMusicV1MusicPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MusicClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.<a href="/src/api/resources/music/client/Client.ts">composeDetailed</a>({ ...params }) -> ElevenLabs.ComposeDetailedMusicResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Compose a song from a prompt or a composition plan.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.composeDetailed({
  outputFormat: 'auto',
  enableLogging: true,
  prompt: 'A prompt for music generation',
  musicLengthMs: 10000,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyComposeMusicWithADetailedResponseV1MusicDetailedPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MusicClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.<a href="/src/api/resources/music/client/Client.ts">composeDetailedStream</a>({ ...params }) -> core.Stream&lt;string&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream a song and its detailed metadata using Server-Sent Events (SSE).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.music.composeDetailedStream({
  outputFormat: 'auto',
  enableLogging: true,
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MusicClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.<a href="/src/api/resources/music/client/Client.ts">stream</a>({ ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream a composed song from a prompt or a composition plan.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.stream({
  outputFormat: 'auto',
  enableLogging: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyStreamComposedMusicV1MusicStreamPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MusicClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.<a href="/src/api/resources/music/client/Client.ts">upload</a>({ ...params }) -> ElevenLabs.MusicUploadResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upload a music file to be later used for inpainting. Price for uploading is the same as the one for song generation. All uploaded content gets inspected for copyright infringement. If copyrighted content is detected, half of the request cost is still charged.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.upload({
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyUploadMusicV1MusicUploadPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MusicClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.<a href="/src/api/resources/music/client/Client.ts">separateStems</a>({ ...params }) -> ArrayBuffer | Uint8Array | Buffer | Blob</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Separate an audio file into individual stems. This endpoint might have high latency, depending on the length of the audio file.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.separateStems({
  outputFormat: 'mp3_22050_32',
  enableLogging: true,
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyStemSeparationV1MusicStemSeparationPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MusicClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## CompositionPlan

<details><summary><code>client.music.compositionPlan.<a href="/src/api/resources/music/resources/compositionPlan/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreateCompositionPlanResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a composition plan for music generation. Usage of this endpoint does not cost any credits but is subject to rate limiting depending on your tier.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.compositionPlan.create({
  enableLogging: true,
  prompt: 'prompt',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.music.BodyGenerateCompositionPlanV1MusicPlanPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CompositionPlanClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Finetunes

<details><summary><code>client.music.finetunes.<a href="/src/api/resources/music/resources/finetunes/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.MusicFinetunePageResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List music finetunes accessible to you (your own, workspace-shared, and ElevenLabs-curated), with optional filtering, sorting, and cursor pagination.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.finetunes.list({
  cursor: 'cursor',
  pageSize: 50,
  visibility: 'private',
  createdBy: 'self',
  sort: 'created_at',
  sortDirection: 'asc',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.music.ListFinetunesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FinetunesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.finetunes.<a href="/src/api/resources/music/resources/finetunes/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.MusicFinetuneResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a new music finetune

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.finetunes.create({
  name: 'nulla est voluptate dolore',
  primaryGenre: 'primary_genre',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyCreateMusicFinetuneV1MusicFinetunesPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FinetunesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.finetunes.<a href="/src/api/resources/music/resources/finetunes/client/Client.ts">get</a>(finetuneId) -> ElevenLabs.MusicFinetuneResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a music finetune.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.finetunes.get('finetune_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**finetuneId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FinetunesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.finetunes.<a href="/src/api/resources/music/resources/finetunes/client/Client.ts">update</a>(finetuneId, { ...params }) -> ElevenLabs.MusicFinetuneResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Update a music finetune.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.finetunes.update('finetune_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**finetuneId:** `string`

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.UpdateMusicFinetuneRequestModel`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FinetunesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.music.finetunes.<a href="/src/api/resources/music/resources/finetunes/client/Client.ts">delete</a>(finetuneId) -> ElevenLabs.MusicFinetuneResponseModel</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a music finetune

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.music.finetunes.delete('finetune_id');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**finetuneId:** `string`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FinetunesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Orders

<details><summary><code>client.productions.orders.<a href="/src/api/resources/productions/resources/orders/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.ListOrdersResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists Productions orders in the workspace. Supports filtering by status and date range, with pagination.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.list({
  pageSize: 20,
  offset: 8,
  status: ['open'],
  startDate: new Date('2023-07-20T21:03:51.582Z'),
  endDate: new Date('2023-07-20T21:03:51.582Z'),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.productions.ListOrdersRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OrdersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.productions.orders.<a href="/src/api/resources/productions/resources/orders/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.CreateOrderResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new Productions order in the workspace. The order starts in the open state and can be configured with items before submission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.create();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.CreateOrderRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OrdersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.productions.orders.<a href="/src/api/resources/productions/resources/orders/client/Client.ts">get</a>(orderId) -> ElevenLabs.OrderResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves full details for a Productions order. Quote and pricing information may not be available immediately; if you wish to see the quote before submission, you may need to poll the order details until it is ready.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.get('prodorder_174ittp321rpaf06haiuchf2q7');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderId:** `ElevenLabs.OrderId`— The ID of the order.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OrdersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.productions.orders.<a href="/src/api/resources/productions/resources/orders/client/Client.ts">update</a>(orderId, { ...params }) -> ElevenLabs.UpdateOrderResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates an open order.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.update('prodorder_d1p6y32ubdl9xm2fjvtwum2jtb', {
  request: {
    name: 'name',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderId:** `ElevenLabs.OrderId`— The ID of the order.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpdateOrderV1ProductionsOrdersOrderIdPatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OrdersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.productions.orders.<a href="/src/api/resources/productions/resources/orders/client/Client.ts">submit</a>(orderId) -> ElevenLabs.SubmitOrderResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Submits an open order for processing. The order must have at least one item. Once submitted, items can no longer be modified. Upon submission, the workspace will be charged for the order. The quote is based on information extracted from the uploaded media, such as its duration. The quote may not be available immediately; if you wish to see the quote before submission, you may need to poll the order details until the quote is ready.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.submit('prodorder_roo4e1ipbz0ozg4xe6j46abcm2');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderId:** `ElevenLabs.OrderId`— The ID of the order.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OrdersClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Media

<details><summary><code>client.productions.orders.media.<a href="/src/api/resources/productions/resources/orders/resources/media/client/Client.ts">register</a>(orderId, { ...params }) -> ElevenLabs.RegisterMediaResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Registers a media file with an order, either by uploading it directly or by providing a URL to fetch it from. Exactly one of `media` or `media_url` must be provided. The registered media can then be referenced when adding order items.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.media.register('prodorder_omizc046oytuyjc9ojz8ghynxo', {
  declaredLanguage: 'declared_language',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderId:** `ElevenLabs.OrderId`— The ID of the order to which this media will be attached.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyRegisterMediaV1ProductionsOrdersOrderIdMediaPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MediaClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.productions.orders.media.<a href="/src/api/resources/productions/resources/orders/resources/media/client/Client.ts">get</a>(orderId, mediaId) -> ElevenLabs.OrderMediaResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves metadata and a time-limited download URL for a previously uploaded media file.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.media.get(
  'prodorder_9lybbnxainmfxeo8ngo1h5p3ol',
  'prodmedia_hqrxyrznvsgel90y1kyoxeehf4',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderId:** `ElevenLabs.OrderId`— The ID of the order.

</dd>
</dl>

<dl>
<dd>

**mediaId:** `ElevenLabs.MediaId`— The ID of the media file.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MediaClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Items

<details><summary><code>client.productions.orders.items.<a href="/src/api/resources/productions/resources/orders/resources/items/client/Client.ts">upsert</a>(orderId, { ...params }) -> ElevenLabs.UpsertOrderItemResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds or updates an order item on an open order. Returns the item ID and the quoted price.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.items.upsert('prodorder_3zckcye116u2cq36n1hb505akk', {
  request: {
    item: {
      mediaId: 'prodmedia_v2vlat01f4g1ydldpxgqfyhv6x',
      sourceLanguage: 'source_language',
      destinationLanguages: ['destination_languages'],
      includeCaptions: true,
      includeSourceCaptions: true,
    },
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderId:** `ElevenLabs.OrderId`— The ID of the order.

</dd>
</dl>

<dl>
<dd>

**request:** `ElevenLabs.BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.productions.orders.items.<a href="/src/api/resources/productions/resources/orders/resources/items/client/Client.ts">remove</a>(orderId, itemId) -> ElevenLabs.RemoveOrderItemResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes an order item from an open order.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.items.remove(
  'prodorder_iki5twl75eoewg4dgy4gic2lyr',
  'proditem_p4r1310wxb7lgbx4nayznnddnr',
);
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderId:** `ElevenLabs.OrderId`— The ID of the order.

</dd>
</dl>

<dl>
<dd>

**itemId:** `ElevenLabs.ItemId`— The ID of the order item.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ItemsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Deliverables

<details><summary><code>client.productions.orders.deliverables.<a href="/src/api/resources/productions/resources/orders/resources/deliverables/client/Client.ts">list</a>(orderId) -> ElevenLabs.OrderDeliverablesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves the delivered files for a completed order. Returns an empty list if the order is not yet completed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.deliverables.list('prodorder_eka8s4bo9h866jqu2s48e4ymrm');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderId:** `ElevenLabs.OrderId`— The ID of the order.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `DeliverablesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Languages

<details><summary><code>client.productions.orders.languages.<a href="/src/api/resources/productions/resources/orders/resources/languages/client/Client.ts">list</a>(orderItemKind) -> ElevenLabs.LanguagesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the available languages for a given order item kind.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.productions.orders.languages.list('dub');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**orderItemKind:** `ElevenLabs.OrderItemKind`— The kind of order item.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `LanguagesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Assets

<details><summary><code>client.assets.<a href="/src/api/resources/assets/client/Client.ts">list</a>({ ...params }) -> ElevenLabs.AssetListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List assets in the workspace, most recently created first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.assets.list({
  pageSize: 30,
  cursor: 'cursor',
  search: 'search',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.ListAssetsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.assets.<a href="/src/api/resources/assets/client/Client.ts">create</a>({ ...params }) -> ElevenLabs.AssetResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upload a new asset.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.assets.create({
  asset: new ArrayBuffer(0),
  name: 'podcast-intro.mp3',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `ElevenLabs.BodyUploadAssetV1AssetsPost`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.assets.<a href="/src/api/resources/assets/client/Client.ts">get</a>(assetId) -> ElevenLabs.AssetResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve a single asset by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.assets.get('5xM2KqOnZyce22SPZ9d4');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**assetId:** `string`— ID of the asset.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.assets.<a href="/src/api/resources/assets/client/Client.ts">delete</a>(assetId) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete an asset by ID.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.assets.delete('5xM2KqOnZyce22SPZ9d4');
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**assetId:** `string`— ID of the asset.

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AssetsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>
