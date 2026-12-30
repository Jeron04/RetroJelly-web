# Camera feature audit

Before adding a camera, check the exact model and regional variant against its manual. Compare the results to the actual controls on both platforms. Record gaps even when a related camera supplies the preset. A blank field or an unverified feature blocks approval for a new model.

## Catalog 2 review

The five profiles use full-frame 35 mm framing (3:2), fixed lenses and no panorama button. No separate spot exposure control was verified. Single-point autofocus alone does not establish spot metering. Manual links use PDF page numbers.

| ID | Model | Base | Manual | Lens and frame | Timer | EV | Date | Flash | Focus and metering | Panorama | Samples | Platform findings | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 44 | Olympus AF-1 | 37 | [Olympus pp. 28, 53](https://www.cameramanuals.org/olympus_pdf/olympus_af-1.pdf) | 35 mm f/2.8 fixed 3:2 | 12 s | No manual EV found | Standard body, off | Automatic low light and backlight | AF, auto exposure | None found | [AF-1](https://www.lomography.com/cameras/3330143-olympus-af-1) | Both offer the documented timer in 4.6.5 | Open |
| 45 | Nikon L35AW AF | 38 | [Nikon p. 3](https://www.cameramanuals.org/nikon_pdf/nikon_l35aw-af.pdf) | 35 mm f/2.8 fixed 3:2 | Approx. 10 s | No manual EV found | Standard body, off | Exact modes need confirmation | Underwater focus needs separate review | None found | [L35AW](https://www.lomography.com/cameras/3358139-nikon-l35awaf) | Both offer the documented timer in 4.6.5 | Open |
| 46 | Canon Sure Shot Supreme | 39 | [Canon pp. 28–29](https://www.cameramanuals.org/canon_pdf/canon_sureshot_supreme_topshot.pdf) | 38 mm f/2.8 fixed 3:2 | 10 s | No manual EV found | Standard body, off | Automatic, fill with cap, flash off | AF, backlight detection | None found | [Supreme](https://www.lomography.com/cameras/3321912-canon-sure-shot-supreme) | Both offer the documented timer in 4.6.5 | Open |
| 47 | Yashica T5D | 14 | [Yashica pp. 53–57, 71–72](https://cameramanuals.org/yashica_pdf/yashica_t5_t5d-eng-lang.pdf) | 35 mm f/3.5 fixed 3:2 | 10 s | No manual EV found | MDY supported | Auto, red-eye, fill, off | AF, landscape | None found | [T5D](https://www.lomography.com/cameras/3351955-yashica-t5d) | Timer and date format match, imprint appearance pending | Open |
| 48 | Ricoh GR1s Date | 8 | [Ricoh pp. 33–35](https://www.cameramanuals.org/ricoh_pdf/ricoh_gr1s.pdf) | 28 mm f/2.8 fixed 3:2 | 10 s | ±2 in ½ stops | MDY supported | Auto, on, off, red-eye, slow sync | Multi AF, single AF, snap, fixed, infinity, aperture priority | None found | [GR1s](https://www.lomography.com/cameras/3338691-ricoh-gr1s) | Timer, EV and date format match, imprint appearance pending | Open |

Version 4.6.5 overrides the three inherited timer settings by exact model name. Earlier app versions still lack those timers. Phone lighting and autofocus approximate the originals. Neither date back has been verified for exact color and placement. The Ricoh monochrome treatment is a film choice.

Ten public thumbnails per camera informed the look. Scan processing, film and lighting vary. The 4.6.5 tests covered all five cameras in Chromium with simulated captures and timer selection, plus Android 15 simulation of labels, delays and framing. Physical phones remain untested.

## Release checklist for every model

- Cite the manual for the exact variant and representative photos. Check film or sensor format, framing, half-frame sequence, focal length, aperture, zoom range and supported stops.
- Check each timer delay and repeat mode, EV limits and increments, focus, spot metering, flash, panorama and model-specific controls. Distinguish unavailable features from missing implementations.
- Verify date hardware and native format, preferring US order when supported. Compare digits, color and placement against an imprinted photo. Hide unsupported controls.
- Compare tones, grain, distortion, sharpness and falloff against samples. Check preview and saved framing, including orientation.
- Check category, numbering, branding, feature icons, guide and control behavior on iPhone, Jelly Star and large Android layouts. Record simulated and physical checks separately.
- For built-in and live additions, record the rows above and resolve discrepancies before marking Reviewed. Document hardware limitations. Recheck inherited behavior when changing a base or either app.
