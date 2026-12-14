---
title: 'How I cut tool calls for an Android agent'
description: "I cut Claude Haiku's tool calls from 178 to 44 on the same five Android tasks. It got all five right on the first run and missed one on the last."
pubDate: 'Dec 13 2026'
kind: field-note
tags: ['Agents', 'MCP', 'Android', 'Evaluation']
featured: false
draft: false
---

![Tool calls on five Android tasks. Haiku used 178, 73 and 44 calls. Sonnet used 85, 52 and 25.](/blog/fingertip-calls.png)

I'm building Fingertip, a set of MCP tools that lets Claude Code, Codex or Cursor use my phone. On the first run, Haiku spent 45% of its calls reading the screen or taking screenshots.

## After a tap

One task asks Claude which Wi-Fi network I'm on. When Claude tapped the search result in Settings, I could read the answer on my phone. Claude got back `ok` and had to ask for the screen.

I changed each action to return the screen. Fingertip waits for 300 ms without an Accessibility event, up to three seconds.

I also cut each element down from ten JSON fields to one line.

```text
screen: package=com.android.settings size=1280x2772 rotation=0 locked=no
[7] RecyclerView (scroll)
  [8] Switch desc="WLAN" (click, checked)
    [9] TextView "WLAN"
```

Here, `8` is the switch and `9` is its label. I combined three tap tools into `phone_tap`, which takes an ID, text or coordinates.

Haiku's separate screen reads fell from 42 to eight, and Sonnet's from 16 to three. Sonnet still took 33 seconds longer. I suspect the wait after each action cost it more time than it saved.

## Scrolling and retries

I used to make Claude calculate swipe coordinates each time it wanted to see more of a list. Now it can give `phone_scroll` the text it's looking for. In one call, Fingertip scrolls up to ten times and reports if the list stops moving.

I put element IDs on screenshots so Claude can tap by ID. I also gave each error a code and a next step.

I once saw `phone_launch` report "Opened Settings" while my phone still showed the home screen. HyperOS blocked the launch because Fingertip lacked permission to open apps from the background. Android's `startActivity` returned normally.

Now `phone_launch` checks which app is in front. If Settings didn't open, it returns `launch_blocked` and tells Claude to tap the Settings icon.

Fingertip had that permission on the second run. I also tested several changes together, so I can't say how many calls each one saved.

## The benchmark

I used the same REDMI Turbo 4 Pro for all five tasks.

1. Find the Android version in Settings.
2. Check the battery percentage in Settings.
3. Read the large title on Fingertip's main screen.
4. Find the current Wi-Fi network through Settings search.
5. Search the web in Edge and read the first result's title.

My script force-stops the app, returns home and starts `claude -p` with only Fingertip's tools. It checks the answers on the phone with read-only `adb` commands.

I ran each task once per model per version in Claude Code. I used Haiku 5.5 at low effort and Sonnet 5.5 at medium effort.

| Model | Tools | Passed | Screenshots | Input tokens | Cost | Time |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Haiku | Original | 5/5 | 39 | 9.2M | $0.193 | 167 s |
| Haiku | Screen after actions | 5/5 | 5 | 3.6M | $0.067 | 152 s |
| Haiku | Final | 4/5 | 0 | 2.0M | $0.045 | 85 s |
| Sonnet | Original | 4/5 | 21 | 4.0M | $1.181 | 102 s |
| Sonnet | Screen after actions | 5/5 | 5 | 2.7M | $0.845 | 135 s |
| Sonnet | Final | 5/5 | 1 | 1.3M | $0.587 | 62 s |

Both models missed the same question about my own app. I asked for "the large title on its main screen". Both gave me the small app name in the top bar. I suspect I worded that one poorly.
