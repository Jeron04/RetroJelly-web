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

## 4.6.6 development review

These are development settings. Open rows are excluded from release approval. Timers are single-shot. Unlisted timer, EV and imprint controls are disabled pending evidence. Native focus, flash, motors, interchangeable optics and optional accessories are not reproduced by phone hardware. Zoom is a simulation of the optical range. Digital extensions are excluded. The exposure controls on the first two Polaroids are provisional.

| ID | Model | Base | Evidence | Lens and frame | Timer | EV | Date | Flash | Focus and metering | Panorama | Samples | Platform findings | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 49 | Polaroid SX-70 | 3 | [Reference](https://cameramanuals.org/polaroid_pdf/polaroid_sx-70-lang01.pdf) | 116 mm f/8 fixed · 79×77 | Off | ±1 by 0.5 | Off | Flashbar | Manual focus, AE | Off | [Gallery](https://www.lomography.com/cameras/3315377-polaroid-sx-70) | Instant · Check wheel limits, print dimensions | Open |
| 50 | Polaroid Spectra | 17 | [Reference](https://www.cameramanuals.org/polaroid_pdf/polaroid_spectra.pdf) | 125 mm f/10 fixed · 91×73 | 12 s | ±0.666667 by 0.666667 | Off | Built-in | Sonar AF, AE | Off | [Gallery](https://www.lomography.com/cameras/3325893-polaroid-spectra) | Instant · 12 s confirmed, verify lighten/darken amount | Open |
| 51 | Fujifilm Instax Wide 300 | 17 | [Reference](https://www.fujifilm.com/us/en/consumer/instax/cameras/wide300/specifications) | 95 mm f/14 fixed · 99×62 | Off | ±0.666667 by 0.666667 | Off | Auto, fill | Two zones | Off | [Gallery](https://www.lomography.com/cameras/3354708-fujifilm-instax-wide-300) | Instant · ±⅔ confirmed, close-up adapter omitted | Open |
| 52 | Ricoh Auto Half | 40 | [Reference](https://www.cameramanuals.org/ricoh_pdf/ricoh_auto_half.pdf) | 25 mm f/2.8 fixed · 24×18 | Off | Off | Off | External | Fixed focus, AE | Off | [Gallery](https://www.lomography.com/cameras/3331384-ricoh-auto-half) | Half-frame · Confirm original revision and flash coupling | Open |
| 53 | Konica Recorder | 41 | [Reference](https://www.cameramanuals.org/konica/konica_aa-35_half.pdf) | 24 mm f/4 fixed · 24×18 | Off | Off | Off | GN 12 | Active AF | Off | [Gallery](https://www.lomography.com/cameras/3315087-konica-recorder) | Half-frame · Check regional AA-35 versus Recorder controls | Open |
| 54 | Pentax Auto 110 | 7 | [Reference](https://www.cameramanuals.org/pentax_pdf/pentax_auto_110.pdf) | 24 mm f/2.8 prime · 17×13 | Off | Off | Off | External | Manual SLR, AE | Off | [Gallery](https://www.lomography.com/cameras/3327263-pentax-auto-110) | 110 Film · Standard lens only, check coverage | Open |
| 55 | Kodak Pocket Instamatic 20 | 0 | [Reference](https://manualzz.com/doc/53746962/kodak-pocket-instamatic-20-instructions) | 25 mm f/9.5 fixed · 17×13 | Off | Off | Off | Magicube | Fixed focus | Off | [Gallery](https://www.lomography.com/cameras/3354507-kodak-pocket-instamatic-20) | 110 Film · Check effective field and flash behavior | Open |
| 56 | Hasselblad 500C/M | 5 | [Reference](https://www.cameramanuals.org/hasselblad/hasselblad_500c_m-swc_m.pdf) | 80 mm f/2.8 Planar · square A12 | Off | Off | Off | External sync | Manual SLR | Off | [Gallery](https://www.lomography.com/cameras/3356993-hasselblad-500cm) | Medium format · Check lens shutter timer variant | Open |
| 57 | Mamiya 7 | 6 | [Reference](https://www.cameramanuals.org/mamiya_pdf/mamiya_7.pdf) | 80 mm f/4 prime · 69.5×56 | 10 s | ±2 by 0.333333 | Off | Hot shoe and PC | Rangefinder, AE | 65×24 adapter | [Gallery](https://www.lomography.com/cameras/3331061-mamiya-7) | Medium format · Adapter crop implemented, check adapter field of view | Open |
| 58 | Holga 120N | 7 | [Reference](https://camera-wiki.org/wiki/Holga) | 60 mm f/8 · 6×6 mask | Off | Off | Off | Hot shoe | Zone focus | Off | [Gallery](https://www.lomography.com/cameras/3331797-holga-120-n) | Medium format · Only monochrome samples, need color and manual | Open |
| 59 | Sony Mavica FD5 | 10 | [Reference](https://camera-wiki.org/wiki/Sony_Mavica_FD5) | Fixed · 4:3 VGA | 10 s | ±1.5 by 0.5 | Off | Built-in | Fixed focus | Off | Pending | Early digital · Need FD5 manual and exact-model photos, verify EV and timer | Open |
| 60 | Nikon Coolpix 990 | 21 | [Reference](https://www.manualslib.com/manual/299358/Nikon-Coolpix-990.html) | 38–115 mm equiv f/2.5–4 · 4:3 | 10 s, 3 s | ±2 by 0.333333 | Off | Built-in | AF, spot metering | Off | [Gallery](https://www.pbase.com/cameras/nikon/coolpix990) | Early digital · Check macro, date and flash options | Open |
| 61 | Canon PowerShot G2 | 21 | [Reference](https://www.usa.canon.com/support/p/powershot-g2) | 34–102 mm equiv f/2–2.5 · 4:3 | 10 s | ±2 by 0.333333 | Off | Built-in, hot shoe | AF, spot metering | Off | [Gallery](https://www.pbase.com/cameras/canon/powershot_g2) | Early digital · Check timer variants and stitch assist | Open |
| 62 | Sony CCD-TRV99 | 26 | [Reference](https://www.manualslib.com/manual/157680/Sony-Ccd-Trv95-Operating-Instructions-Primary-Manual.html?page=98) | 4.1–73.8 mm 18× · 4:3 | Off | Off | Off | Video light to verify | AF | Off | Pending | VHS & Hi8 · Verify Hi8 footage, NightShot and date controls | Open |
| 63 | Panasonic PV-L558 | 25 | [Reference](https://www.manualslib.com/manual/3732625/Panasonic-Palmcorder-Palmsight-Pv-L558.html?page=45) | 3.8–87.4 mm 23× · 4:3 | Off | Off | Off | Video light to verify | AF | Off | Pending | VHS & Hi8 · Verify VHS-C footage, angle and date controls | Open |

Reference checks include the Spectra manual self-timer section, the Mamiya 7 specifications on PDF page 33, Nikon pages 36, 39, 104 and 105, Sony page 98 and Panasonic page 45. The Holga and FD5 references are secondary. The Canon and Instax references are manufacturer specifications.

Each film gallery supplied six thumbnails. The Nikon and Canon comparison uses model-specific PBase pages only. The FD5 link returned a general brand index, which was excluded. The web tests exercise the paired half-frame sequence and still captures with a simulated stream. Android checks run in Robolectric. Neither physical camera output nor recorded footage has been validated.

## Test coverage

- Chromium with simulated camera input captured all 13 new still models and joined both half-frame pairs. The final Canon timer list and Sony camcorder zoom were checked in the updated Android test and generated guide.
- Web picker layout checks at 320×568, 390×844, 430×932 and 844×390 covered all six affected groups. Android 15 simulation checked model selection, controls and framing. The Android picker layout test covered 480×854, 854×480 and 1344×2992.
- The 72 measurements in calibration/range_samples.json summarize luminance, chroma, red versus blue, center versus corner brightness and adjacent pixel differences. They cannot separate the subject, lens, film and scanner. The Holga set contains only grayscale scans.
- Camera labels use text where official art is unavailable. No new date imprint is enabled. Physical testing on iPhone and Android and comparison against matching original video footage remain outstanding.
- Both camcorders produced clips with simulated browser input. Android Lab includes the updated guide as an offline asset.
