# Video and GIF references

Attached video and GIF references are documents with duration and dimensions. Use `crible_read_attachment` `info`, then `frames` for a time-labelled overview (up to 12 frames per request), then `frame` (time) or `frames` (startTime, endTime, times) to inspect motion in detail. There is no fixed total frame budget: walk successive ranges across the entire relevant duration when the task requires thorough animation analysis.

An overview does not establish continuous playback or exact easing. For accurate recreation, inspect short contiguous ranges around each transition or fast motion, revisit uncertain intervals, track timestamps and coverage, and combine rendered reference poses with AE motion key and curve audits.

Never claim every frame was checked or audio was heard when only sampled images were returned. Audio transcription is not implemented. Codec failures are explicit: suggest MP4 H.264 or WebM; do not substitute the first frame of an animated GIF for animation analysis.

Note: `crible_read_attachment` reads files attached in the Crible panel chat. In an external chat, ask the user for the file path or attach it in the panel.
