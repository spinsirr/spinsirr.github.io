---
title: 'Skipping the second pass in streaming speech recognition'
description: 'I skipped 4,950 second passes on 10,000 recordings. The error rate rose from 4.47% to 4.52%.'
pubDate: 'Dec 19 2026'
kind: field-note
tags: ['Speech recognition', 'Performance']
featured: false
draft: false
---

I tried two ways to skip about half the second passes in speech recognition. One saved an estimated **3.5%** of total inference time. The other saved **11%**.

The difference came down to when I decided to stop.

## Two ways to finish a sentence

I use [X-ASR](https://github.com/Gilgamesh-J/X-ASR) to show words as someone speaks. When they stop, a [second model](https://huggingface.co/csukuangfj2/sherpa-onnx-x-asr-zipformer-transducer-zh-en-punct-2026-06-03) can listen to the whole recording and replace the draft. Both models run locally.

On 10,000 recordings, the second model fixed more errors than it introduced. But the benefit was uneven. It made 1,447 transcripts better and 512 worse. On the remaining 8,041, the error count stayed the same.

I wanted to predict which recordings would benefit from another pass. The streaming model already gave me useful clues. How often did it change a word? How close were the scores for its top candidates?

I trained a small linear model on 21 signals, including those two. It has 21 weights and one bias. It predicts how many errors another pass might remove.

## The cost of waiting

In the first version, I let the streaming model finish the sentence before deciding whether to run the second model. That meant I always computed the last few words of a draft I might discard.

I moved the decision to the moment the audio ends. If the second model gets the recording, the streaming model can stop immediately. Otherwise, it finishes the draft. If that leaves me with no text, I run the second pass anyway.

![Estimated mean inference time per clip. A full second pass takes 341 ms in total. Choosing after the draft takes 329 ms. Choosing at the end of the audio takes 303 ms.](/blog/skipping-the-second-pass-in-streaming-speech-recognition/time.svg)

*The blue section stays the same. All three approaches process the live audio as it arrives.*

The early decision sent 5,014 recordings straight to the second model. Another 36 needed a retry because the draft was empty. That left **4,950 skipped passes**. I kept 95% of the reduction in errors and saved an estimated **11% of total inference time**.

I checked whether the early rule had simply picked easier clips. I kept its exact choices and added back the cost of finishing every draft. The estimate went from 303 to 329 ms per recording. That extra work accounted for almost the entire gap.

## Where it helped less

On 90 longer recordings with no long pauses, the same approach skipped only 24 second passes. The estimated saving fell to 5.3%. Those clips came from just two speakers.

I started by counting how often the second model ran. The number I had missed was how often both models finished the same sentence.

## Benchmark Setup

- **Audio.** I used 10,000 public clips from 211 speakers across [AISHELL-1](https://www.openslr.org/33/), [LibriSpeech](https://www.openslr.org/12/) and [ASCEND](https://huggingface.co/datasets/CAiRE/ASCEND). The longer clips lasted 5 to 9.9 seconds. They shared 71 recordings with the larger set.
- **Recognition.** I used a 480 ms streaming encoder with blended weights. Both models used FP32 and kept four candidates per step. I counted errors by Chinese character, English word or digit sequence. I ignored punctuation.
- **Decision.** I split speakers into five groups. For each group, I fit the rule on the other four and used their median score as the threshold.
- **Timing.** I timed each stage three times on the 90 clips with one CPU thread on an M4 Pro using ONNX Runtime. I used the median times to estimate costs across all 10,000 clips. The estimates exclude the decision rule, model loading and display time. I haven’t measured the savings on a phone.

[Compare the recognition results](/blog/skipping-the-second-pass-in-streaming-speech-recognition/replay.csv) or [download the time estimates](/blog/skipping-the-second-pass-in-streaming-speech-recognition/costs.csv). I share these measurements under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
