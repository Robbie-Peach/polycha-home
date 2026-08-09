# Agent Guidelines

## Tooling and Environment Problems

When a task fails because a required tool, runtime, binary, library, codec, or environment capability is missing, stop and solve that problem first.

Do not silently downgrade the approach, work around the missing tool, or choose a weaker fallback just to keep moving. Identify the missing capability, explain the blocker briefly, install or configure the correct tool when possible, verify it works, and then return to the original task.

Use fallback approaches only after the proper toolchain has been attempted and either fixed or confirmed unavailable.

## Source Intake Before Generation

When source material is a video, slideshow, image sequence, contact sheet, or screen recording that may contain many distinct images, do not treat a few keyframes as sufficient by default.

First determine the source structure. If the video is made from still images or discrete visual segments, extract and index the full set when possible, preserving order, timing, filenames or frame IDs, and visual roles. Use sparse keyframes only for a true continuous-motion video, or when full extraction has been attempted and is not possible.

For culture, poster, brand, or visual-system tasks, build the translation chain from the indexed material rather than from a small sample. The output should be traceable to the source set, not to whichever few frames were easiest to extract.

## Visual Design Review

For generated posters, covers, KVs, ads, and other designed images, do not accept a result just because it contains the requested elements.

Review the image as design: composition, figure-ground relationship, light and dark contrast, color balance, material consistency, depth logic, typography, and whether the result feels like a coherent visual decision rather than a simple collage.

Text must be treated carefully. Avoid broken, truncated, pseudo-readable, or malformed Chinese characters in final-looking work. If exact text matters, plan for manual typesetting outside the image model. If text is only atmospheric, make it clearly abstract graphic form rather than half-readable failed typography.

If the generated result has obvious design problems, name the problems and revise the prompt or workflow before presenting it as final.

## Asset Diversity In Visual Compositions

Avoid repeating the same source image, object, motif, silhouette, or near-identical material in one poster unless repetition is the explicit design concept.

For collage, editorial, poster, KV, and cover work, check whether multiple elements are visually doing the same job. Repeated trees, repeated sculptural tops, repeated building fragments, repeated object close-ups, or near-duplicate crops make the result feel assembled from limited assets rather than designed.

Before generating or finalizing, assign each visible source element a distinct role such as main object, texture, background, scale cue, color accent, or structural frame. If two elements have the same role and similar shape or source, remove one, replace it with a different visual family, or abstract it so it no longer reads as a duplicate.

When a repeated motif is intentional, vary its scale, crop, rhythm, opacity, and semantic role clearly enough that it reads as a deliberate system rather than accidental reuse.
