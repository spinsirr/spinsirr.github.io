---
title: 'Tuning on-device dictation for an Android keyboard'
description: 'After the last audio frame, P95 time to corrected text fell from 550 ms to 432 ms. All 90 final transcripts stayed the same.'
pubDate: 'Dec 19 2026'
kind: field-note
tags: ['Android', 'Speech recognition', 'Performance', 'Evaluation']
featured: false
draft: false
---

My Android keyboard, sona, returned corrected text in under half a second on **89 of 90 recordings**, up from 74. Once the second pass had a complete transcript, I skipped the last step of the live draft. I also ran independent corrections in parallel.

![P95 time from the last audio frame to corrected text fell from 550 to 432 ms. Each line pairs the original and revised times for one recording.](/blog/tuning-on-device-dictation-for-android/latency.svg)

*I timed each recording from the last audio frame until correction finished. P95 is the 86th time when I sort the 90 results from fastest to slowest.*

One recording showed me where to look. The second speech model took 367 ms, but the corrected text took 608 ms. The keyboard still had to send it to the app.

That last step matters when I dictate. I hold the space bar to speak and see words as I go. When I lift my thumb, I want the final text on screen within half a second. I measured that delay separately.

## Three clocks on one phone

My first prototype used Chrome as a microphone and a local service on the phone. A bilingual Zipformer model on the CPU wrote a draft. A 480 ms [X-ASR](https://github.com/Gilgamesh-J/X-ASR) streaming model processed the same audio and replaced the draft when I stopped.

That setup depended on a USB connection to start the service. I moved recording and recognition into an Android app. Then I added long-press dictation to a fork of [Fcitx5 for Android](https://github.com/fcitx5-android/fcitx5-android). I could switch between typing and speaking in the same text field.

I kept three measurements separate.

- **First text.** How long before the engine returns a letter, digit or Chinese character?
- **Processing time.** How much time does the phone spend on each 480 ms of speech?
- **Final text.** How long after I release the space bar can I see the result in the receiving app?

The recorder reads 640 samples at 16 kHz. That gives it 40 ms of audio per read. A separate thread takes those frames from a queue. The recorder can keep reading while the recognizer works. A full queue stops the session with an error so I know if I lose audio.

I also had to stop the transcript from jumping as new words arrived. The app follows new lines only when I am at the bottom. I can scroll up and read an earlier sentence while the phone adds punctuation and checks Chinese characters in the background.

## Getting the first word sooner

I tried both the 160 ms and 480 ms streaming models. I kept the 480 ms version with punctuation. The setting tells me how much audio each regular step advances. The recognizer may still need more speech before it can choose a word.

I tried reducing the score for a blank, the choice to emit nothing yet. Two of four samples produced text one step sooner. One sample also changed its first output. I needed a test that charged for wrong words.

I fine-tuned four tensors near the end of the encoder on 1,536 recordings. On the phone, 43 of 48 validation clips produced live text in both versions. The faster version needed 357 ms less audio on average across those 43. On all 48, errors rose from 99 to 106. Punctuation marks fell from 24 to one.

That last change was easy to miss. My error metric ignores punctuation.

I built a Gymnasium environment to replay the choice between waiting and taking the early result. I charged the policy 1.5 times as much for adding an error as it earned for removing one. It saved just three errors on 1,315 PC test clips. On the 878 clips with comparable timing, it needed 76 ms less audio on average.

Back on the 48 phone clips, I tried beam search with four candidate transcripts at each step. That change alone took the error count from 99 to 100. I mixed the original and tuned weights equally and increased punctuation scores. With four candidates, the count fell to 91.

For the preview, I let the engine try up to two extra steps near the start. It could wait for the regular result if the candidates disagreed. In a separate real-time replay, 16 of 19 clips produced live text in both versions. All 16 started earlier with the new preview and startup boost. The median paired gain was 78 ms at the engine.

## What I put on the NPU

I moved the encoder and joiner to the phone’s neural processing unit (NPU). The encoder turns audio into features. The joiner combines those features with recent text to score the next token. The CPU runs the small text decoder and tracks the four candidates.

The decoder took a median of 0.047 ms per regular block in the power test. I left it on the CPU.

The power setting mattered more. I replayed one public sample repeatedly on battery power, with 166 regular blocks per setting.

| High performance request | Median per block | Whole phone |
| --- | ---: | ---: |
| At startup only | 117.4 ms | 1.05 W |
| Throughout dictation | 48.6 ms | 1.23 W |
| While each block runs | 52.0 ms | 1.03 W |

I chose the third setting. The phone could release the request while it waited for more audio. These short trials estimate power for the entire phone. They cannot predict battery life.

Next I halved the number of bits per encoder weight and kept the activation precision unchanged. In an unpaced replay of 96 clips, median encoder time fell from 24.8 to 16.7 ms. The two versions made 168 and 167 errors over 997 reference units. I treated that difference as inconclusive.

### The cost of passing state to the next block

The encoder returns a set of arrays that the next step reads. Shared memory let me reuse the storage. But the same integer could represent different values at the two ends of a connection.

Only 25 of 116 pairs could initially exchange buffers directly. I gave each pair its own common scale and zero point, keeping the length counter as an integer. Now all 116 pairs could exchange buffers.

Across 70 real-time blocks per version, median cache handling fell from 2.969 to 0.011 ms. The entire block went from 41.0 to 37.9 ms. The encoder itself took slightly longer. Three transcripts changed, although the total error count stayed at 167.

## Why I kept a second pass

I replaced the two streaming models with one live X-ASR model and a separate [offline X-ASR model](https://huggingface.co/csukuangfj2/sherpa-onnx-x-asr-zipformer-transducer-zh-en-punct-2026-06-03). Both run locally. The second model reads the audio again and can produce words outside the four live candidates.

I compared the two outputs on a computer using 10,000 recordings from 211 speakers. The set contained 4,800 [AISHELL-1](https://www.openslr.org/33/), 4,000 [LibriSpeech](https://www.openslr.org/12/) and 1,200 [ASCEND](https://huggingface.co/datasets/CAiRE/ASCEND) clips.

I counted Chinese characters, English words and digit sequences. Mixed error rate (MER) divides insertions, deletions and substitutions by the number of reference units.

The second pass reduced errors from 7,601 to 6,160 across 137,709 units. MER fell from **5.52% to 4.47%**. The second pass helped 1,447 clips, tied on 8,041 and hurt 512. It even introduced errors in 234 previously perfect transcripts.

## The last half second

I started loading the correction models as soon as the first words appeared. After five seconds of speech, a quiet interval of 480 ms lets sona send the first part to the offline model. Recording continues while that model works.

To test the case where this fails, I chose 90 ASCEND recordings from two speakers. Each lasts 5 to 9.9 seconds. The longest quiet interval lasts 440 ms. None gives the keyboard the pause it needs.

I tried sliding a shorter window across the audio. The faster version met the time target for processing, but it added 18 errors.

Then I looked at the end of the streaming pass. It was still computing the last words of a draft that the offline result would replace.

```java
boolean complete =
    proof.hasOfflineText();
String tail = complete
    ? ""
    : engine.finish();
```

If the second result is missing or incomplete, the keyboard still finishes the live transcript. I also ran independent Chinese passages through correction in parallel and read character scores in batches.

| Phone replay · 90 clips | P95 to corrected text | Errors |
| --- | ---: | ---: |
| Original whole clip | 550 ms | 155 |
| Faster sliding window | 479 ms | 173 |
| Revised whole clip | 432 ms | 155 |

The revised version finished under 500 ms on 89 clips, up from 74. Every final transcript matched the original, including punctuation and case. The recording that took 608 ms now took 459 ms.

[Compare all 90 timings](/blog/tuning-on-device-dictation-for-android/timing.csv). The clock starts at the last audio frame and stops when correction finishes. It excludes the keyboard and display.

### When the text reaches the screen

I used a separate test in the keyboard. I played **one public sample 20 times** and matched each release to the frame Android reported as presented.

| From space bar release | P95 |
| --- | ---: |
| Keyboard submits text | 428 ms |
| App draws text | 436 ms |
| Display presents the frame | 459 ms |

[Those 20 runs](/blog/tuning-on-device-dictation-for-android/display.csv) tell me how consistently this sample finishes. I still need a display measurement across the 90 different recordings.

## How much work can the two passes share?

I tested three ways to reduce repeated work. These experiments ran on computers. The keyboard still uses the full second pass.

**Predict the next candidates.** I used the live transcript to suggest candidates for the offline decoder. The decoder checked them in batches and computed any missing scores. On the 90 recordings, decoding time dropped 23%. The whole second pass went from 141.4 to 136.3 ms on average. All token sequences matched.

**Reuse the encoder.** I tested a cascaded encoder by freezing the streaming encoder and training a small convolutional network to refine its output. The offline transcripts supplied the training targets. Adding 9,671 recordings took training from 6.35 to 14.50 hours of audio.

On 4,292 held-out clips, the new network made 44 fewer errors than streaming alone. The 95% interval for the improvement ranged from −0.016 to +0.168 percentage points across speakers. I could not tell whether the improvement would hold for new speakers.

**Choose when to listen again.** I trained a ridge regression model with 21 weights and one bias. Its target was the number of errors the second pass could remove. It used information available at release, including clip length, candidate scores and how often the draft changed.

| Same 4,292 test clips | MER |
| --- | ---: |
| Streaming alone | 5.853% |
| First refinement model | 5.908% |
| More training audio | 5.777% |
| Selective second pass | 4.895% |
| Full second pass | 4.855% |

I fit the decision rule on 5,708 other clips. On the test set, it skipped 1,960 second passes and made 23 more errors than the full system.

## When to make the decision

For a broader replay, I split all 10,000 clips into five groups by speaker. Each group used a rule trained on the other four. I set the threshold near the median training score.

At release, the rule sent 5,014 clips straight to the offline model. Another 36 went there after the streaming model returned no text. That left **4,950 skipped second passes** and 69 extra errors. MER rose from 4.473% to 4.523%.

I used the 90 recordings to estimate how much inference time each choice would save on a computer. The estimate excludes the decision rule, model loading and the interface.

| Decision point | Second passes skipped | Estimated time saved |
| --- | ---: | ---: |
| After streaming finishes | 4,978 | 3.5% |
| At release, with a retry for empty text | 4,950 | 11.0% |

Waiting for the final draft gave the rule more information. It also forced every clip to pay for the end of the streaming pass. On the 90 continuous recordings, the earlier rule skipped only 24 second passes. The estimated saving fell to 5.3%.

[Download the replay results](/blog/tuning-on-device-dictation-for-android/replay.csv). In the file, `prefix50` makes the decision at release. The `final50` rule waits for the final draft. I have yet to measure the rule on the phone.

The next test I care about is the one my thumb starts. I want to run those same 90 recordings through the keyboard, with and without the rule, and time the frame that shows the words.

## Benchmark Setup

**Phone.** I ran the Android tests on an ARM64 phone with an SM8735 chip. QNN ran the encoder and joiner on the NPU through the HTP backend. The CPU extracted audio features, ran the decoder and managed beam search.

**Precision.** The power test used a 16-bit encoder and joiner. For the weight comparison, I changed the encoder from 16-bit to 8-bit weights and kept 16-bit activations. The cache test used this W8A16 encoder, a 16-bit joiner and four candidates.

**Timing.** I replayed the 90 continuous clips in real time, feeding the phone 40 ms of audio per frame. I timed each version once per clip. The separate display test used Android’s `DisplayPresentTime` for 20 repeats of one clip.

**Accuracy.** On the computer, both X-ASR models used FP32 weights, a beam width of four and the same punctuation adjustment. The streaming model used the blended encoder. The 10,000 recordings included 71 of the 90 continuous clips.

**Time estimates.** I used one CPU thread on an M4 Pro with ONNX Runtime. I ran the 90 clips three times and took the median for each stage per clip. I estimated total time from the number of streaming blocks, offline windows and decoding frames.

*The timing chart and data use public recordings from CAiRE’s ASCEND corpus. I share the derived measurements under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The downloads contain no audio or transcripts.*
