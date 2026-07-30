# AURA — Universal Image Prompt Playbook

A single JSON shape that works across **Higgsfield (seedream_v4_5 / Nano Banana Pro / FLUX-pro)**, **Midjourney v7**, **Imagen 4**, **GPT-Image-2**, and **Stable Diffusion / FLUX**. Each model gets a different *render path* but the source-of-truth JSON is identical.

---

## 1. Core principle

> One JSON spec per shot. Per-model render presets stay outside the spec.

A prompt is just structured data. The model-specific flags (`--ar`, `--quality`, `--style`, negatives) belong in a thin adapter — never in the JSON itself. This means:
- You can A/B the same shot across 3 models.
- You can re-render any image months later without re-deriving the prompt.
- You can tweak *one field* (lighting, palette, palette only) without rewriting the whole brief.

---

## 2. The canonical schema

```jsonc
{
  "id": "01_hero_mountain",
  "shot_intent": "Hero background plate. The 3D WebGL ring will be composited on top. Do NOT include any ring in the generation.",
  "aspect_ratio": "16:9",
  "deliverable_use": "hero background under WebGL canvas",

  "subject": {
    "primary": "Misty alpine mountain peak rising through low cloud cover",
    "secondary": null,
    "identity_lock": null,
    "negative_subject": ["jewelry", "rings", "people", "text", "logos"]
  },

  "environment": {
    "location": "high-altitude alpine summit at golden hour",
    "background_layers": [
      "soft gradient sky from blush peach to lavender to powder blue",
      "distant snow-capped peaks fading into haze",
      "low rolling cloud bank wrapping the foreground rocks",
      "moss-covered granite boulders catching warm rim light"
    ],
    "atmosphere": "ethereal, weightless, dawn calm",
    "weather": "still, soft fog, no wind"
  },

  "lighting": {
    "key": "golden-hour sun, low angle, behind-camera",
    "fill": "soft pastel sky bounce",
    "rim": "warm peach kiss on rock edges",
    "shadow_quality": "soft, long, low contrast",
    "color_temperature_K": 4200
  },

  "color_palette": {
    "primary": ["#F4D9D0", "#E8C5B8", "#D4A5A5"],
    "secondary": ["#A8B5C7", "#7C8FA8"],
    "accent": ["#FFEFD5"],
    "mood": "blush dawn, weightless, premium wellness"
  },

  "camera": {
    "lens_mm": 50,
    "aperture_f": 5.6,
    "shutter": "1/250",
    "iso": 200,
    "perspective": "eye-level, slight low angle looking up at the peak",
    "composition": "rule-of-thirds with negative space top-left and top-right for headline + portrait card",
    "depth_of_field": "mid (peaks soft, foreground rocks crisp)"
  },

  "style": {
    "aesthetic": "high-end editorial wellness photography",
    "rendering": "photorealistic, cinematic, premium product-launch quality",
    "grain": "subtle natural film grain",
    "post": "lifted blacks, soft contrast curve, no HDR halos"
  },

  "composition_guides": {
    "safe_zones": {
      "top_left_text": "Wellness inspired by nature",
      "top_right_card": "lifestyle portrait insert (separate asset)",
      "center": "RESERVED for 3D ring (WebGL composite — leave clean)",
      "bottom_center": "RESERVED for Shop Now CTA pill"
    }
  },

  "negative_prompt": [
    "text", "watermark", "logos", "jewelry", "rings", "people",
    "harsh sun flare", "oversaturation", "stock-photo cheese", "tilt-shift",
    "fisheye", "low resolution", "deformed geometry"
  ]
}
```

### Field rules
- **`shot_intent`** — single sentence. The "why this exists." Future-you reads this first.
- **`identity_lock`** — `null` unless reusing a Soul ID or reference face. Format: `{ "soul_id": "...", "reference_image": "path", "preserve": ["face", "hair"] }`.
- **`composition_guides.safe_zones`** — explicit space for headline / WebGL / CTA. Critical for the hero, where the ring must NOT appear in the bitmap.
- **`negative_prompt`** — list, not a paragraph. Adapters fold it into the model's negative slot.
- **Hex palettes** — concrete, not "soft pastels." Anchors the model.

---

## 3. Render-path adapters (per model)

The same JSON drives all of them. The adapter is ~15 lines per model.

### Higgsfield Nano Banana Pro (best text, best composites)
```bash
higgsfield generate create nano_banana_pro \
  --prompt "$(jq -r '.shot_intent + " | " + .subject.primary + " | " + (.environment.background_layers | join(", ")) + " | lighting: " + .lighting.key + " | " + .style.aesthetic + " | palette: " + (.color_palette.primary | join(", "))' shot.json)" \
  --aspect "$(jq -r .aspect_ratio shot.json)" \
  --quality high
```

### Higgsfield seedream_v4_5 (best photoreal lifestyle)
```bash
higgsfield generate create seedream_v4_5 \
  --prompt "$(jq -r '. | tostring' shot.json)" \
  --quality high
# seedream digests structured JSON natively — feed whole spec
```

### Midjourney v7
```
/imagine prompt: {subject.primary}, {environment.background_layers joined}, {lighting.key}, {style.aesthetic}, {color_palette.mood}, shot on {camera.lens_mm}mm f/{camera.aperture_f} --ar 16:9 --style raw --v 7 --no {negative_prompt joined}
```

### FLUX-pro / Imagen 4
- Flatten to natural-language paragraph in the order: **subject → environment → lighting → camera → style → palette → negatives**.
- Drop the JSON keys; keep the values.

### GPT-Image-2 (gpt-image-1 successor)
- Pass `shot_intent` as system instruction.
- Pass remaining JSON as user content.
- Set `quality: "hd"`, `size` from `aspect_ratio`.

---

## 4. The render workflow

```
prompts/*.json   ← source of truth (you edit these)
       │
       ▼
   render.sh <prompt.json> <model>   ← adapter (see §3)
       │
       ▼
   public/assets/*.{webp,jpg}        ← Next.js consumes
```

Once a shot looks right, lock it: copy the chosen render to `public/assets/` and commit the exact JSON next to it. Never reach for "regenerate from memory" — always rerun the JSON.

---

## 5. Aesthetic constraints for AURA

Non-negotiable across every shot:

1. **No jewelry / no rings ever appear in generated images.** The ring is WebGL.
2. **Palette stays in the blush-dawn / pewter / glacial-blue family.** Bright reds, neon, hot pinks are out.
3. **Humans are calm, eyes-closed-or-soft-gaze.** No teeth-bared smiles. No corporate stock vibes.
4. **Skin texture stays real** — pores, subsurface scatter, no AI plastic. Always include "natural skin texture, visible pores, no smoothing" in the subject block when humans appear.
5. **Negative space is sacred.** Every hero/section shot must reserve a clean third for typography or the 3D ring composite.
6. **Aspect ratios:** hero 16:9, lifestyle portraits 4:5, full-bleed sections 21:9, product macros 1:1.

---

## 6. Soul ID / identity locking

If a shot needs the same model across multiple images (testimonials, founder, ambassador):
```jsonc
"identity_lock": {
  "soul_id": "8bf1ca5b-ca8d-4975-91f3-1e92c158c523",
  "preserve": ["face", "hair_color", "skin_tone"],
  "allow_drift": ["expression", "pose", "wardrobe"]
}
```
Higgsfield adapter then appends `--soul-id <id>`. MJ adapter appends `--cref <reference_url>`.

---

## 7. Worked example — the hero shot

The hero in §2 generates a **clean mountain plate**. Critically, the ring is missing. That's intentional — the WebGL canvas mounts on top with a transparent background, so the ring lives in real 3D, with real reflections and DPR-correct anti-aliasing, on top of a baked photoreal background.

If you ever decide to bake a static fallback for SEO/OG image purposes, use this same JSON but flip `composition_guides.safe_zones.center` to a literal `"center": "silver wellness ring resting on mossy granite"`. Two builds, one source.

---

## 8. Versioning

Each JSON has an `id`. When you iterate, do **not** mutate — copy to `01_hero_mountain.v2.json` and bump. Keep v1 around. You will want to A/B the dawn palette against a dusk variant before launch, and the only way to do that cleanly is to keep the old spec.
