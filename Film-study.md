# RetroJelly 4.1.2 film study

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
