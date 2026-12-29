# RetroJelly film study

[Compare 4.3 and 4.4 lens rendering](https://jeron04.github.io/RetroJelly-web/Compare.html)

Drag across the same exposure to see the difference. For a useful test, open a photo with red fabric, neon signs or a bright window against a dark room. Try the Contax T2 first, then the Ricoh GR1 and Polaroid OneStep. Use **2.5× detail** to inspect grain. The comparison runs locally in your browser and does not upload your photo.

## What changed in 4.4

Profiles vary the amount of radial distortion and the softening toward the edges of the lens. Flash illumination falls away from the center, and in very low light the renderer limits how much it lifts the deepest shadows. These are visual simulations. Actual flash power, focus distance and depth of field depend on the device.

The XA, L35AF, AF35M and EKTAR H35 are new interpretations. The original thumbnail study below did not cover those four cameras. The comparison slider applies both renderers to the same profile, including the new ones.

## What changed in 4.3

Look for detail in dark colors and the transitions around bright lights. A hard cutoff in just one color channel used to flatten some saturated areas and suppress their grain. Each analog stock now has a gradual transition into deep shadow and its own highlight curve. Color negatives also lose some saturation at the darkest and lightest ends of the print. The black-and-white cameras keep a steeper highlight response. Instant prints reach softer whites sooner.

Bright areas can scatter light into darker surroundings. The engine now discounts the brightness already present at the receiving pixel, so a uniformly bright wall contributes no halo to itself. A finer layer breaks up larger grain patterns in saved prints. The iPhone live preview still uses the lightweight tint.

## How we checked the result

The project’s 221 stock references and 290 camera gallery thumbnails informed the direction of these changes. On the five color negative stocks, the median difference between the highest and lowest RGB channels ranged from 13 to 16 levels in the deepest shadows and 35 to 48 in midtones. Those ranges describe the gallery images. Lighting, subject, scanning, compression and processing also affect the result.

For a controlled comparison, we rendered the same 2560 × 1920 chart through the previous and new WebGL pipelines. Both used the same metering and frame seed. The following results cover the color negative cameras, with equal weight for each camera and stock pairing.

| Test | 4.2 | 4.3 |
| --- | ---: | ---: |
| Pixels with at least one RGB channel at zero on eight deliberately vivid patches | 30.12% | 3.19% |
| Standard deviation of brightness on a middle-gray patch, in 8-bit levels | 4.03 | 4.04 |

Mean absolute change across the two skin-tone patch averages was 0.019 levels per RGB channel. The chart tests consistency under one illuminant. It cannot predict every skin tone or scene.

We also checked the [coastal photograph](https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&q=90) in the comparison tool. Across the color negative pairings, mean brightness rose by 0.13 levels out of 255. The largest shift in a single pairing was 0.55. These are whole-image averages, so changes in individual shadows or highlights can be larger.

In a separate 2560 × 1920 middle-gray test, the Contax T2 with Gold 200 kept grain strength near 3.38 levels. Neighboring pixel correlation fell from 0.67 to 0.61. This indicates a finer texture at that enlargement. The new T2 measurements were 2.50 for Ektar 100, 2.99 for Portra 400 and 3.38 for Gold 200.

## Earlier calibration work

In 4.1.1 the grain limits could make three different negatives look almost alike on the Contax T2. The new renderer applies stock-specific grain strength after the camera's base limits. The camera keeps its lens character, and the texture changes with each exposure. For instant film we also raised the darkest tones and softened bright areas. Monochrome profiles now differ in how red and blue subjects translate to gray.

## Checking grain

Kodak reports Print Grain Index for 24 × 36 mm negatives enlarged 4.4× to a 4 × 6 inch print on page 3 of each linked sheet. The last two columns measure the standard deviation of rendered luma on the same middle-gray input, in 8-bit levels using (R + 2G + B) ÷ 4 over the center 64 × 64 pixels. Only the ordering is comparable across the two methods.

| Film and technical sheet | Kodak PGI | T2 in 4.1.1 | T2 in 4.1.2 |
|---|---:|---:|---:|
| [Ektar 100](https://business.kodakmoments.com/sites/default/files/files/resources/e4046_ektar_100.pdf) | <25 | 3.43 | 2.49 |
| [Portra 400](https://business.kodakmoments.com/sites/default/files/files/resources/e4050_portra_400.pdf) | 37 | 3.45 | 3.01 |
| [Gold 200](https://business.kodakmoments.com/sites/default/files/files/resources/E7022_Gold_200.pdf) | 44 | 3.47 | 3.37 |

Black-and-white references included [Tri-X 400](https://business.kodakmoments.com/sites/default/files/files/resources/f4017_TriX.pdf), [HP5 Plus](https://www.ilfordphoto.com/amfile/file/download/file/1903/product/691/) and [Delta 100](https://www.ilfordphoto.com/amfile/file/download/file/3/product/679/). Diffuse RMS granularity uses a different scale, so the Kodak print index comparison only covers color negatives.

## What the photographs showed

The instant samples had the narrowest typical brightness range. The middle 90% of tones spanned roughly 46 to 196, compared with 25 to 224 for Gold. This informed the direction of the instant adjustment. Applying those endpoints to every picture would wash out scenes that naturally have deep shadows.

Each row summarizes public Lomography thumbnails. We cropped to 14–86% of width and 14–77% of height to reduce border effects, computed 8-bit luma using RGB weights 0.213, 0.715 and 0.072, then took the gallery median of each per-photo percentile.

| Linked gallery | Photos | P5 | P50 | P95 |
|---|---:|---:|---:|---:|
| [Gold 200](https://www.lomography.com/films/871920737-kodak-gold-200-35mm/photos) | 25 | 25.0 | 139.4 | 224.1 |
| [Ektar 100](https://www.lomography.com/films/871912245-kodak-ektar-100/photos) | 23 | 36.0 | 146.5 | 225.5 |
| [Portra 400](https://www.lomography.com/films/871910984-kodak-portra-400/photos) | 24 | 22.7 | 122.9 | 214.6 |
| [Superia X-TRA 400](https://www.lomography.com/films/871964136-fujifilm-superia-xtra-400/photos) | 25 | 32.1 | 117.4 | 206.0 |
| [UltraMax 400](https://www.lomography.com/films/871945457-kodak-ultramax-400-35mm/photos) | 25 | 26.1 | 134.9 | 224.2 |
| [HP5 Plus](https://www.lomography.com/films/871911956-ilford-hp5-plus-400/photos) | 24 | 22.5 | 129.5 | 221.6 |
| [Tri-X 400](https://www.lomography.com/films/871911232-kodak-tri-x-400/photos) | 25 | 15.6 | 136.0 | 228.0 |
| [Polaroid Originals Color 600](https://www.lomography.com/films/871965831-polaroid-originals-color-600-film/photos) | 25 | 46.4 | 136.7 | 195.6 |
| [Delta 100](https://www.lomography.com/films/871914988-ilford-delta-100-35mm/photos) | 25 | 15.0 | 132.6 | 237.0 |

These 221 photos vary in subject, lighting, camera, processing, age and scanner settings. Some share a photographer or roll. Gallery tags are self-reported. Thumbnail compression obscures grain. These observations guide creative decisions and cannot establish an exact match to a physical negative. No gallery images are redistributed.
