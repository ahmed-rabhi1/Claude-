# Glow After 50: AI UGC Playbook

Five short-form videos for an AI avatar promoting a glow skincare product to American women over 50, built from the three reference videos. Each video has a shot list, image prompts (start frames), video prompts (motion), and edit notes.

`[PRODUCT]` is a placeholder everywhere: the product was not named in the brief. Swap in the real name, format (serum, balm, cream, mist) and packaging before generating.

---

## 1. What the three reference videos do

Analyzed frame by frame, with cut timing from scene detection. The audio was not transcribed, so this covers visuals, text and pacing only.

| | Coffee under-eye (11s) | Clove and rice water (7s) | Banana peel (25s) |
|---|---|---|---|
| Hook, first frame | Face fills frame, brush already spreading dark paste under the eye | Bottle held 10 cm from lens, covering half the face | Spotted banana waved at camera |
| Hook text | "I'm 52. My skin eats coffee to glow up" | "Clove & Rice Water / The Glow Combo" | "Natural BOTOX at 53" |
| Cuts | 13 cuts, about 0.85s each | 7 cuts, about 1s each | 22 cuts, about 1.1s each |
| Camera | Handheld selfie, extreme close-ups | Handheld selfie plus one overhead bowl shot | One locked tripod framing, jump cuts only |
| Middle | Pour coffee, honey, water; stir; brush on | Overhead ingredients; bottle again; spritz | Peel, bite (joke), press peels on forehead, chin, nose |
| Payoff, last 1 to 2s | Clean face, fingers lifting cheeks, "Helps me look less puffy" | Glossy skin, finger pointing at cheek | Tight close-up, finger on cheek, "(read caption)" |
| Wardrobe and set | Black top, dark room, soft window light | Black tank, headband, plain gray room | Black robe, vanity shelves behind |

### The shared formula

1. **Action is already happening in frame one.** Nobody says hello. Something is touching the face or sitting close to the lens before the viewer decides to scroll.
2. **Age in the hook text.** "I'm 52", "at 53". It tells the over-50 viewer in one second that this is for her.
3. **A kitchen object as the pattern interrupt.** Coffee, rice, a banana. Familiar, free, slightly absurd on a face.
4. **No talking head.** One line of text per beat, 4 to 7 words, sitting in the same spot the whole video.
5. **Black clothing, plain background.** Skin and product are the only bright things in frame.
6. **A cut about every second**, each one a new step, never a new angle of the same step.
7. **The last shot is always the same:** close face, visible sheen, one finger touching the cheek.
8. **The recipe lives in the caption.** That drives caption opens, saves and rewatches.
9. **Short enough to loop.** The 7 second one ends on the pose it started near.

---

## 2. Market read

I could not pull live view counts or TikTok Shop rankings from here, so treat this as direction and check it against what you see in the feed.

- **"Natural" is being sold mostly by affiliates.** NPR's reporting on beef tallow found the same few brands (Good Ol' Days, Evil Goods, Betr4you, HolyCow) repeated by a large pool of commission creators. That is your exact model, and it is crowded. Dermatologists quoted there and in 2026 trend coverage are skeptical, and the trend is described as fading.
- **Demand from this age group is rising on short video.** Spate data reported in the press showed "mature skin makeup" searches up about 73% year over year on TikTok.
- **These women feel ignored and distrust retouching.** In AARP's surveys, about 7 in 10 liked ads showing women of various ages and wished for more realistic images. Mintel found more than half of women over 40 were lukewarm on "pro-aging" slogans. Show real-looking skin and skip the slogans.
- **Hype works less well on this buyer.** Glossy's reporting suggests viral influencer tactics convert older shoppers less reliably than they do younger ones. Friends' recommendations matter more. Calm, specific and useful beats loud.

**What this means for your content:** a believable 50-plus face with visible texture, one useful tip per video, plain claims, and the product as the easy daily version of the tip. Post every video to Instagram Reels and Facebook Reels as well as TikTok and YouTube Shorts; this age group is heavier on Meta.

---

## 3. Rules that protect the account and the commissions

These shaped every script below.

- **Turn on the AI label.** TikTok requires a label on realistic AI-generated video and can remove unlabeled posts. Meta has an equivalent label. The goal of the realism work below is quality, with the label on.
- **No invented personal results.** The FTC rule on fake reviews and testimonials (in force since October 2024) covers testimonials from people who do not exist, AI-generated ones included. An avatar saying "I'm 56 and this erased my wrinkles" is that. So the scripts speak about skin over 50 and about the product, and never claim the avatar's own before and after.
- **Disclose the commission.** Put "#ad" or "I earn commission" at the start of the caption, and use the platform's paid partnership or affiliate toggle.
- **Cosmetic words only.** Say "looks", "feels", "glow", "hydrated", "plump-looking", "less puffy-looking". Avoid "Botox", "lifts", "removes wrinkles", "repairs", "heals", "anti-inflammatory", and any before/after image generated by AI.
- **Kitchen recipes carry real risk on mature skin.** Coffee grounds are abrasive on thin under-eye skin, and clove can irritate. The scripts show DIY as a gentle, occasional thing with "patch test" in the caption, and clove is swapped out.

---

## 4. The avatar

Use this block word for word in every image prompt so the face stays consistent. Generate one hero portrait first, then use it as the character reference image for everything else.

```text
AVATAR: American woman, 56 years old. Shoulder-length silver-blonde bob, slightly
uneven, a few flyaways, gray visible at the roots and temples, tucked behind one ear.
Hazel eyes with slightly hooded lids. Fair skin with warm undertone, light freckles
and two or three faint sun spots on the cheekbones, visible pores on nose and cheeks,
crow's feet, smile lines, fine horizontal forehead lines, slight under-eye creping,
soft jawline, a little redness around the nostrils. Natural thin brows, no lash
extensions, no makeup except a trace of tinted lip balm. Short clean natural nails,
no polish, hands with visible veins and knuckle lines, plain thin gold wedding band.
Thin gold chain necklace. Black cotton waffle robe.
```

```text
SETTING: Small American bathroom in daylight. White subway tile, a wall mirror edge,
a folded gray hand towel, a toothbrush cup slightly out of focus. One window to the
left gives soft cool daylight; a warm ceiling bulb adds a faint yellow cast on the
right side of the face.
```

```text
REALISM: Shot on an iPhone front camera held at arm's length, 24mm look with slight
wide-angle stretch near the edges, deep focus, no background blur. Unfiltered and
unretouched: real skin texture, fine facial hair catching the light, uneven tone,
natural asymmetry. Slight sensor noise in the shadows, mild highlight clipping on
the forehead, off-center framing, vertical 9:16.
```

```text
NEGATIVE: smooth skin, airbrushed, beauty filter, plastic or waxy skin, symmetrical
face, model, glamour, studio lighting, ring light catchlights, cinematic, shallow
depth of field, bokeh, long nails, extra fingers, warped hands, text, captions,
logos, watermark, 3D render, illustration.
```

```text
MOTION (add to every video prompt): Handheld phone footage with small natural shake
and one slight reframing. Real-time speed, no slow motion. Natural blinking, small
head movements, breathing visible in the shoulders. Skin moves and creases when
touched. Camera does not orbit, zoom or dolly. No music, no speech, room tone only.
```

### What keeps it from looking generated

- **One action per clip, 3 to 5 seconds.** Long clips drift. Cut each to about 1 second in the edit.
- **Start every clip from an image.** Image-to-video holds the face; text-to-video redraws it.
- **Never let the model draw the product or any text.** Film the real product in your own hands for the insert shots (hands only, no face needed), or feed a real product photo as a reference. Add all words in the editor.
- **Hands on the face are where it breaks.** One hand, slow, fingertips only. Generate four takes and keep the one where the fingers stay five.
- **Finish like a phone video.** Export at 1080 by 1920, 30 fps. Add 3 to 5% grain and a touch of sharpening, then no other filter.
- **Keep the imperfections.** A flyaway hair, a towel in the background and a slightly crooked frame do more than any prompt keyword.

---

## 5. Edit structure for every video

| Beat | Time | What happens |
|---|---|---|
| Hook | 0 to 1.5s | Motion already under way, object near the lens or on the face. Hook text on screen from frame one. |
| Setup | 1.5 to 4s | The kitchen ingredient or the problem, 2 to 3 quick cuts. |
| Turn | 4 to 6s | The honest line: fun, but not a routine. |
| Product | 6 to 9s | Real product in hand, texture shot, application. |
| Payoff | last 2s | Close face, sheen, one finger on the cheek. Call to action text. |

- **Cuts:** every 0.8 to 1.2 seconds, hard cuts only. No transitions, no zoom effects.
- **Text:** white sans serif with a soft shadow, one line, fixed in the lower-middle of the frame, clear of the platform buttons. Set it about 20% larger than you would for a younger audience.
- **Sound:** a quiet trending audio at low volume under real room sounds (pour, stir, pump click, pat). Add those sounds yourself; they do a lot of the realism work.
- **Loop:** end on a pose close to the first frame.
- **Call to action:** on-screen "(read caption)" or "the one I mean is in my bio"; caption opens with the disclosure, then the tip, then the link line.

---

## 6. The five videos

Every image prompt below ends with the four blocks from section 4. Paste `AVATAR`, `SETTING`, `REALISM`, and put `NEGATIVE` in the negative field. Every video prompt ends with `MOTION`.

### Video 1: Coffee morning (12s)

Modeled on the coffee reference. Handheld, extreme close-ups.

| Time | Shot | On-screen text |
|---|---|---|
| 0 to 3s | A: brush spreading coffee paste under one eye (3 cuts: wide, tight, other side) | Over 50? Your under-eyes like coffee too |
| 3 to 5.5s | B: grounds, honey, water into a white bowl (3 cuts) | Coffee + honey + water |
| 5.5 to 7s | C: looking at camera with both patches on, small shrug | Fun on Sunday. Messy on Monday. |
| 7 to 10s | D: real product in hand, one pump on fingertips, pat under eye | The 20-second version |
| 10 to 12s | E: clean face, two fingers resting on cheekbone | In my bio. (read caption) |

```text
IMAGE A: Extreme close selfie, face fills the frame, head tilted slightly left. Her
right hand holds a flat black silicone mask brush, mid-stroke, spreading a thick,
grainy dark-brown coffee paste in a crescent under her left eye. The paste is wet
and uneven with visible grounds. A white ceramic bowl with paste smeared on the rim
sits blurred at the bottom-left corner. She looks into the lens, calm, mouth closed.
```

```text
VIDEO A: She drags the brush slowly outward under her eye, leaving a thicker grainy
trail, then lifts the brush away and glances at the lens. The skin under the eye
shifts slightly under the brush.
```

```text
IMAGE B: Close shot looking down at a small white ceramic bowl held in her left palm
over the bathroom counter. Inside, a mound of dry dark coffee grounds with a few
stray grounds on the rim. Her robe sleeve and the counter edge are visible.
```

```text
VIDEO B: A thin stream of amber honey falls from above onto the coffee grounds and
pools, then a small splash of water follows. Her hand tilts the bowl slightly.
```

```text
IMAGE C: Selfie at chest-up distance. Coffee paste crescents under both eyes. She
looks straight at the lens with a small closed-mouth smile and raised eyebrows.
```

```text
VIDEO C: She gives a small shrug and a short breath of a laugh through her nose,
eyes crinkling, then looks down toward the counter.
```

```text
IMAGE D: Close selfie, clean bare face, slightly damp at the hairline. Her left hand
is raised beside her face with a small pearl of pale serum on the pad of her ring
finger. [Use the real product photo as reference if it must appear in frame.]
```

```text
VIDEO D: She dabs the serum under her eye with her ring finger in three light pats,
moving outward. The skin dimples very slightly with each pat and leaves a faint sheen.
```

```text
IMAGE E: Tight selfie from slightly above, face turned a quarter to the window so
daylight catches a soft natural sheen on the cheekbone. Index and middle finger rest
lightly on the cheekbone. Relaxed half smile. Pores and fine lines clearly visible.
```

```text
VIDEO E: She turns her face slowly from the window back to the lens, presses her
fingertips gently into her cheek once, and smiles a little wider.
```

Caption: `#ad I earn commission. Coffee mask: 1 tbsp fine grounds, 1 tsp honey, splash of water. Pat on, do not scrub, rinse after 5 minutes, patch test first. For every other day of the week, [PRODUCT] is the link in my bio.`

### Video 2: Rice water (8s, loops)

Modeled on the clove and rice reference, with the clove removed.

| Time | Shot | On-screen text |
|---|---|---|
| 0 to 2s | A: clear spray bottle of cloudy rice water held right up to the lens, tilted side to side | Rice water. The glow trick after 50. |
| 2 to 3s | B: overhead, rice soaking in a glass bowl | (same text stays) |
| 3 to 5s | C: eyes closed, one spritz across the face | Nice. Lasts 3 days in the fridge. |
| 5 to 8s | D: real product, one drop pressed into the cheek, finger stays on cheek | This one lasts. (bio) |

```text
IMAGE A: Selfie where a small clear plastic spray bottle is held so close to the lens
that it covers the left half of the frame. The bottle holds cloudy white rice water
with a layer of rice grains settled at the bottom. Behind it, half of her face is
visible and slightly soft, one eye looking at the lens. Fingertips with short natural
nails grip the bottle top and bottom.
```

```text
VIDEO A: She tilts the bottle slowly to the right and back; the rice grains slide and
tumble through the cloudy water. Her eye stays on the lens.
```

```text
IMAGE B: Directly overhead shot of a clear glass measuring bowl on a wooden kitchen
counter, white rice submerged in cloudy water, a wooden spoon resting on the edge.
Flat daylight, phone shadow faintly visible at one edge.
```

```text
VIDEO B: Her hand enters from the right and swirls the rice once with the wooden
spoon; the water turns cloudier.
```

```text
IMAGE C: Chest-up selfie, eyes closed, chin slightly raised, a black fabric headband
holding her hair back. Her right hand holds the spray bottle about 20 cm from her face.
```

```text
VIDEO C: She presses the sprayer once. A fine mist drifts across her face, she
flinches very slightly, then opens her eyes and exhales. Tiny droplets sit on her
cheek and forehead.
```

```text
IMAGE D: Close selfie, face turned a quarter left, skin lightly dewy. Her index
finger presses gently on the high point of her cheek. Slight smile, eyes on the lens.
```

```text
VIDEO D: She presses and releases her cheek twice with one fingertip, the skin
springing back, then tilts her head toward the light.
```

Caption: `#ad I earn commission. Rice water mist: rinse half a cup of rice, soak 30 minutes in clean water, strain, keep cold, toss after 3 days. For glow that does not live in the fridge, [PRODUCT], link in bio.`

### Video 3: The banana peel question (20s)

Modeled on the banana reference. One locked framing on a tripod or shelf, jump cuts only. This is the save-and-share video.

| Time | Shot | On-screen text |
|---|---|---|
| 0 to 2s | A: holds up a spotted banana, raises an eyebrow | The banana peel trick. After 50? |
| 2 to 5s | B: peels it, takes a bite (2 cuts) | Step 1: eat the banana |
| 5 to 10s | C: rubs the inside of the peel on one cheek and the forehead (4 cuts) | Peel = a little moisture. That is all. |
| 10 to 12s | D: drops the peel, looks at camera, flat expression | It is not Botox. Sorry. |
| 12 to 17s | E: real product, apply to cheeks and forehead (3 cuts) | What skin over 50 needs every day |
| 17 to 20s | F: leans in to close-up, finger on cheek | (read caption) |

```text
IMAGE A to E base: Phone propped on a bathroom shelf at eye level, static frame.
She stands centered from the waist up, about one meter from the lens. In her right
hand, raised beside her face, a ripe banana with brown spots. One eyebrow lifted,
closed-mouth smile.
```

```text
VIDEO A: She wiggles the banana once beside her face and raises her eyebrow higher.
Camera is completely still.
VIDEO B: She peels the banana in three strips with both hands, takes one bite, and
chews while looking at the lens with amused eyes. Camera is completely still.
VIDEO C: Holding one strip of peel, she rubs its pale inner side in small slow
circles on her right cheek, then across her forehead. The skin moves with the peel
and is left slightly shiny. Camera is completely still.
VIDEO D: She lowers the peel out of frame, looks at the lens with a deadpan
expression, then shakes her head slightly. Camera is completely still.
VIDEO E: With clean fingertips she smooths a small amount of cream from the center
of her cheek outward, then across her forehead, slow upward strokes with one hand.
Camera is completely still.
```

```text
IMAGE F: Same bathroom, she has leaned in so her face fills the frame, slightly
below lens height. Index finger on her cheek, soft sheen on cheekbone and forehead,
smile lines and pores visible, warm relaxed smile.
```

```text
VIDEO F: She leans the last few centimeters toward the lens, taps her cheek once,
and smiles.
```

Caption: `#ad I earn commission. Banana peel will not hurt and it will not do much either. Skin after 50 holds less water and makes less oil, so the daily job is moisture you keep on. That is what [PRODUCT] is for. Link in bio.`

### Video 4: Three things (15s)

List format. No kitchen item; the pattern interrupt is the countdown.

| Time | Shot | On-screen text |
|---|---|---|
| 0 to 2s | A: holds up three fingers close to the lens, face behind them | 3 things skin over 50 stops forgiving |
| 2 to 5s | B: splashing face, steam on the mirror | 1. Hot water |
| 5 to 8s | C: pressing a towel to the face, then stops and pats | 2. Rubbing dry |
| 8 to 12s | D: real product onto damp skin | 3. Skipping this on damp skin |
| 12 to 15s | E: payoff close-up | The one I mean is in my bio |

```text
IMAGE A: Selfie with her left hand held close to the lens showing three raised
fingers, slightly large from the wide-angle lens, five fingers total, natural
knuckles. Her face is behind the hand, direct eye contact, serious expression.
```

```text
VIDEO A: She folds the three fingers down one at a time, then drops the hand to
reveal her face and tilts her head.
```

```text
IMAGE B: Side angle from a phone leaning on the counter. She bends over a white
sink, hair held back by a black headband, water running, hands cupped full of water
just below her face, light steam on the mirror.
```

```text
VIDEO B: She brings the cupped water up to her face once; water runs down her
wrists and drips from her chin. She straightens slightly, eyes closed.
```

```text
IMAGE C: Chest-up selfie, face wet, holding a gray hand towel against one cheek.
```

```text
VIDEO C: She presses the towel flat to her cheek, lifts it, and presses it to her
forehead. Patting, never rubbing. A few droplets remain at the hairline.
```

```text
IMAGE D and E: reuse Video 1 images D and E with a damp hairline.
```

Caption: `#ad I earn commission. Lukewarm water, pat dry, moisturize while skin is still damp. Number 3 is the one most of us skip. I use [PRODUCT] for it, link in bio.`

### Video 5: The texture video (10s)

The direct seller. Pin it to the top of the profile. Film shots A and B with the real product and your own hands; do not generate them.

| Time | Shot | On-screen text |
|---|---|---|
| 0 to 2s | A (real footage): product opened right at the lens, texture scooped or pumped | For skin over 50 that feels tight by noon |
| 2 to 4s | B (real footage): texture spread on the back of a hand | [One true texture fact, e.g. "No fragrance"] |
| 4 to 8s | C: avatar applies to cheek and neck (3 cuts) | Morning. Night. That is the routine. |
| 8 to 10s | D: payoff close-up | Link in bio |

```text
IMAGE C: Close selfie in the bathroom at night, warm bulb as the main light, window
dark. Hair clipped back. Fingertips of her right hand rest on her cheek with a thin
layer of cream not yet rubbed in, visible as a slightly white, wet streak.
```

```text
VIDEO C: She smooths the streak of cream outward along her cheekbone to her temple,
then sweeps down the side of her neck. The cream turns from white to a clear sheen.
```

```text
IMAGE D: reuse Video 1 image E, relit warm for night.
```

Caption: `#ad I earn commission. [PRODUCT]: [two real facts from the product page]. Link in bio.`

---

## 7. Hook bank for testing

Shoot each video once and export three versions with different first-line text.

- Over 50? Your under-eyes like coffee too
- Nobody told us skin changes this much after 50
- The 50-plus glow trick sitting in your pantry
- Rice water after 50: worth it?
- The banana peel trick. After 50?
- 3 things skin over 50 stops forgiving
- If your face feels tight by noon, watch this
- Menopause skin is a different skin

Compare versions on three-second hold and average watch time, then on link clicks. Keep the winner's hook style for the next batch.

## 8. First two weeks

- One post a day, same hour, rotating the five videos with different hooks.
- Cross-post every video to TikTok, Instagram Reels, Facebook Reels and YouTube Shorts.
- Reply to every comment in the first hour. Pin a comment that repeats the tip and the link line.
- After 14 days, make three new videos in the style of the best performer.

---

## Sources

- [NPR: What's behind the beef tallow skincare trend](https://www.npr.org/2025/06/02/nx-s1-5398375/beef-tallow-balm-natural-skincare-tiktok)
- [Who What Wear: 2026 skincare trends](https://www.whowhatwear.com/beauty/skin/2026-skincare-trends)
- [The Good Trade: tallow skincare brands for 2026](https://www.thegoodtrade.com/features/tallow-skincare/)
- [AARP: Boomer and Gen X women feel ignored by beauty brands](https://www.aarp.org/press/releases/2019-10-15-boomer-and-gen-x-women-feel-ignored-by-beauty-and-grooming-product-makers-aarp-survey-finds)
- [AARP: Mirror/Mirror five-year retrospective](https://www.aarp.org/pri/topics/aging-experience/demographics/mirror-mirror-five-year-retrospective/)
- [Glossy: how brands are reaching women over 40](https://www.glossy.co/beauty/beauty-wellness-briefing-how-brands-are-successfully-reaching-women-over-40/)
- [ABC News: influencers over 50 are changing the conversation on aging](https://abcnews.go.com/living/story/influencers-50-changing-conversation-aging-109363636)
- [AOL: 40+ beauty influencers are it-girls, too](https://www.aol.com/40-beauty-influencers-girls-too-103000464.html)
- [FTC: final rule banning fake reviews and testimonials](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials)
- [TikTok Support: about AI-generated content](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content)
- [Healthline: DIY coffee scrub](https://www.healthline.com/health/beauty-skin-care/diy-coffee-scrub)
