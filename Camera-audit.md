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

## 4.6.6 regular catalog

Only the configurations below are included in the regular expansion. Timers are single-shot. Unlisted timer, EV and imprint controls are absent for these configurations. Native focus, flash, motors, interchangeable optics and optional accessories are not reproduced by phone hardware. Zoom is a simulation of the optical range. Digital extensions are excluded. The exposure controls on the first two Polaroids are provisional.

| ID | Model | Base | Evidence | Lens and frame | Timer | EV | Date | Flash | Focus and metering | Panorama | Samples | Platform findings | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 49 | Polaroid SX-70 | 3 | [Reference](https://cameramanuals.org/polaroid_pdf/polaroid_sx-70-lang01.pdf) | 116 mm f/8 fixed · 79×77 | Off | ±2 marks | Off | Flashbar | Manual focus, AE | Off | [Gallery](https://www.lomography.com/cameras/3315377-polaroid-sx-70) | Original manual-focus SX-70, diagrams 11A–C. Two marks each way, not calibrated EV. Accessory timer excluded. 46 mm equivalent. | Reviewed |
| 50 | Polaroid Spectra | 17 | [Reference](https://www.cameramanuals.org/polaroid_pdf/polaroid_spectra.pdf) | 125 mm f/10 fixed · 91×73 | 12 s | Lighten / Center / Darken | Off | Built-in | Sonar AF, AE | Off | [Gallery](https://www.lomography.com/cameras/3325893-polaroid-spectra) | Standard Spectra, exposure and self-timer sections. Three positions, switchable programmed flash and 12 s. No repeated timer. | Reviewed |
| 51 | Fujifilm Instax Wide 300 | 17 | [Reference](https://www.fujifilm.com/us/en/consumer/instax/cameras/wide300/specifications) | 95 mm f/14 fixed · 99×62 | Off | ±0.666667 by 0.666667 | Off | Auto, fill | Two zones | Off | [Gallery](https://www.lomography.com/cameras/3354708-fujifilm-instax-wide-300) | Manufacturer specifications confirm ±⅔, two focus zones, auto/fill. No inherited timer. Phone AF replaces zone selector and close-up attachment. | Reviewed |
| 52 | Ricoh Auto Half | 40 | [Reference](https://www.cameramanuals.org/ricoh_pdf/ricoh_auto_half.pdf) | 25 mm f/2.8 fixed · 24×18 | Off | Off | Off | External | Fixed focus, AE | Off | [Gallery](https://www.lomography.com/cameras/3331384-ricoh-auto-half) | Original model manual pp. 29, 36, 39. Uni-Focus, 1/30 flash sync. No later SE timer. Two shots per output. | Reviewed |
| 53 | Konica Recorder | 41 | [Reference](https://www.cameramanuals.org/konica/konica_aa-35_half.pdf) | 24 mm f/4 fixed · 24×18 | Off | Off | Off | GN 12 | Active AF | Off | [Gallery](https://www.lomography.com/cameras/3315087-konica-recorder) | [Recorder / AA-35 identity](https://camera-wiki.org/wiki/Konica_Recorder), manual pp. 2, 13. Standard horizontal version, not DD. Switchable flash, paired output. | Reviewed |
| 54 | Pentax Auto 110 | 7 | [Reference](https://www.cameramanuals.org/pentax_pdf/pentax_auto_110.pdf) | 24 mm f/2.8 prime · 17×13 | Off | Off | Off | External | Manual SLR, AE | Off | [Gallery](https://www.lomography.com/cameras/3327263-pentax-auto-110) | Manual p. 2. Original 110 with 24 mm standard prime, 47° diagonal, TTL auto exposure. AF130P accessory, no Super timer. | Reviewed |
| 55 | Kodak Pocket Instamatic 20 | 0 | [Reference](https://manualzz.com/doc/53746962/kodak-pocket-instamatic-20-instructions) | 25 mm f/9.5 fixed · 17×13 | Off | Off | Off | Magicube | Fixed focus | Off | [Gallery](https://www.lomography.com/cameras/3354507-kodak-pocket-instamatic-20) | Instructions, specifications and print section. Processing date belongs to print margin. Magicube approximated by phone light. 51 mm equivalent. | Reviewed |
| 56 | Hasselblad 500C/M | 5 | [Reference](https://www.cameramanuals.org/hasselblad/hasselblad_500c_m-swc_m.pdf) | 80 mm f/2.8 Planar · square A12 | Off | Off | Off | External sync | Manual SLR | Off | [Gallery](https://www.lomography.com/cameras/3356993-hasselblad-500cm) | A12 and 80 mm CF. Manual p. 20 confirms CF leaf shutter sync. No earlier C lens timer. Square, 44 mm equivalent. | Reviewed |
| 57 | Mamiya 7 | 6 | [Reference](https://www.cameramanuals.org/mamiya_pdf/mamiya_7.pdf) | 80 mm f/4 prime · 69.5×56 | 10 s | ±2 by 0.333333 | Off | Hot shoe and PC | Rangefinder, AE | 65×24 adapter | [Gallery](https://www.lomography.com/cameras/3331061-mamiya-7) | Manual p. 33. 80 mm, ±2 in thirds, 10 s. Optional 65×24 crop narrows the nominal long edge by 65/69.5. | Reviewed |
| 58 | Holga 120N | 7 | [120N manual](https://www.freestylephoto.com/static/pdf/product_pdfs/holga/holga-manual.pdf) | 60 mm f/8 · 6×6 mask | Off | Off | Off | Hot shoe | Zone focus | Off | [Gallery](https://www.lomography.com/cameras/3331797-holga-120-n) | 120N manual, 6×6 mask, 60 mm f/8 and f/11, hot shoe. [Color and B&W examples](https://www.freestylephoto.com/144120-Holga-120N-Camera-Black). Retain color and strong edge falloff. | Reviewed |
| 59 | Nikon Coolpix 990 | 21 | [Reference](https://www.manualslib.com/manual/299358/Nikon-Coolpix-990.html) | 38–115 mm equiv f/2.5–4 · 4:3 | 10 s, 3 s | ±2 by 0.333333 | Off | Built-in | AF, spot metering | Off | [Gallery](https://www.pbase.com/cameras/nikon/coolpix990) | Manual pp. 36, 39, 104–105. 3/10 s, ±2 by thirds, spot, auto/cancel/fill. Macro to 2 cm depends on the native lens. No date imprint. | Reviewed |
| 60 | Canon PowerShot G2 | 21 | [PowerShot G2 manual](https://archive.org/details/manualsbase-id-112348) | 34–102 mm equiv f/2–2.5 · 4:3 | 10 s | ±2 by 0.333333 | Off | Built-in, hot shoe | AF, spot metering | Off | [Gallery](https://www.pbase.com/cameras/canon/powershot_g2) | Manual pp. 49–54, 69 and print section. Stitch Assist sequences do not crop. DPOF date is for printing. 10 s, spot, ±2 by thirds. | Reviewed |


### Optical and rendering review

For the ten film configurations the prime is fixed in the app. The equivalents are rounded estimates using the negative diagonal. The two CCD cameras sample their optical ranges at 38/50/76/115 and 34/50/68/102 mm. Neither has a digital extension here. Half-frame pairs follow phone orientation. The Mamiya adapter simulates a mask and crop, without changing film transport.

The following medians are from six reference thumbnails per model in calibration/range_samples.json. The first three columns are luminance percentiles. Δ is mean absolute horizontal pixel difference, a combined signal of edges and grain. Corner values depend on scene content.

| Gallery | 5% | 50% | 95% | Chroma | R−B | Center−corner | Δ |
|---|---|---|---|---|---|---|---|
| 3325893-polaroid-spectra | 25.4 | 94.6 | 201.6 | 33.0 | 28.8 | -3.7 | 3.6 |
| 3327263-pentax-auto-110 | 10.7 | 104.1 | 228.6 | 40.7 | 5.1 | 10.3 | 8.9 |
| 3331061-mamiya-7 | 22.3 | 138.3 | 245.5 | 31.8 | 14.8 | 44.7 | 9.7 |
| 3354708-fujifilm-instax-wide-300 | 30.0 | 142.9 | 239.7 | 26.7 | 10.4 | -44.8 | 10.9 |
| 3354507-kodak-pocket-instamatic-20 | 42.2 | 102.4 | 202.8 | 26.5 | 18.2 | -27.0 | 10.9 |
| 3356993-hasselblad-500cm | 24.7 | 101.6 | 207.1 | 29.0 | 15.1 | 44.2 | 9.0 |
| 3315377-polaroid-sx-70 | 25.7 | 79.4 | 228.7 | 66.0 | 62.2 | -28.7 | 6.1 |
| 3315087-konica-recorder | 14.1 | 28.3 | 165.5 | 27.6 | 21.4 | -13.3 | 7.9 |
| 3331384-ricoh-auto-half | 18.4 | 127.9 | 233.2 | 16.6 | 2.4 | 6.1 | 17.1 |
| 3331797-holga-120-n | 23.5 | 119.9 | 234.6 | 0.0 | 0.0 | 13.6 | 7.7 |
| nik990 | 42.9 | 136.9 | 210.3 | 27.2 | 18.7 | -14.5 | 7.8 |
| cameras_canon_powershot_g2.html | 32.7 | 125.4 | 222.7 | 17.3 | -2.8 | -55.1 | 13.8 |

The SX-70 samples support warmer color than Spectra. Wide 300 retains brighter mids. The 110 presets separate crisp Pentax detail from softer, warmer Kodak shadows. Ricoh keeps a lighter curve than Recorder. The square Holga uses greater barrel distortion and corner shading than the two medium-format primes. Its first six scans were monochrome, so the additional color examples informed saturation. The CCD pair uses much finer grain than 110 and mild distortion. These are artistic estimates. Scans cannot isolate optical distortion or grain from subject, film, scanner and compression.

### Simulation boundaries

The focus and flash columns describe original equipment. Both apps rely on phone focus and exposure. They simulate compensation, spot sampling on the two CCD models, and timed single releases. No additional repeated timer or date back is enabled. The phone light stands in for a flash or accessory where supported. Flash duration, output, precision synchronization, preflash, slow sync, red-eye, manual focus, macro distances, physical aperture, bracketing, multiple exposures and bulb operation are outside the simulation. Accessory flash and automatic flash remain constrained by phone hardware. The guide and labels describe available controls. Missing logo artwork uses text.

### Excluded from this release

Sony CCD-TRV99 and Panasonic PV-L558 remain open for real footage and date placement. Lab identifiers are separate from the regular catalog.

### Platform results

Chromium with a simulated camera captured all twelve models, including two complete paired outputs. The automated checks covered timing, exposure limits, native date exclusions, adapter aspect, flash pulse and WebGL errors. Picker checks included favorite persistence and removal at 320×568, 390×844, 430×932 and 844×390. Android 15 Robolectric checked label names, timer cycling, zoom defaults, both frame orientations, date exclusions, spot visibility and exposure limits. Picker interactions included pinning and unpinning at 480×854, 854×480 and 1344×2992. All twelve guide entries match the model names in the Android and web builds. These are simulation results. Physical phone optics, flash and device-specific performance were not measured.

## 4.6.7 regular catalog

| ID | Model | Base | Manual | Lens and frame | Timer | EV | Date | Flash | Focus and metering | Panorama | Samples | Platform findings | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 61 | Sony Mavica FD5 | 10 | [Sony MVC-FD5/FD7, pp. 19–21 and specifications](https://archive.org/details/w-0007206-m/page/n20/mode/1up) | 4.8 mm f/2, 47 mm equivalent, fixed 4:3 VGA | 10 s single | ±1.5 EV in [½ steps](https://www.digicammuseum.de/kameras/detailansicht/kamera/Kamera/techdata/mvc-fd5/) | Playback metadata only | Built-in on/off | Fixed focus, macro switch, AE, no spot | None | [Dinosaur Cove](https://www.flickr.com/photos/63096025@N05/12188533043/) · [Lilly](https://www.flickr.com/photos/54130577@N05/22397744579/) | Early digital, FD7 palette family with dedicated optics, framing, flash, timer and compensation | Reviewed |

Sony distinguishes the FD5 from the zoom-equipped FD7. The screen indicators are excluded from the picture. The clock sets file dates. Both apps disable inherited zoom, spot, date and panorama and use one fixed framing. The physical macro switch (about 8–25 cm), AE lock, floppy storage, field/frame readout and flash timing are outside this simulation. Phone autofocus and flash depend on the device. The VGA sampling grid is simulated within the saved image.

The photographers identify the FD5 in their descriptions. Mean RGB was 89/93/89 for the coastline and 102/101/82 for the flower excluding the added white border. Mean horizontal luminance differences were 4.7 and 8.6 at the available sizes. The profile keeps softer detail, slight cool bias and restrained noise. Neither image establishes a strong corner vignette or measurable barrel distortion. Both effects are kept low. Subject color and resizing limit the comparison.

Simulated checks passed on both platforms. Chromium tested all seven exposure positions, model transitions from the FD7, label 09/09, flash options, timer, guide fields and hidden controls at 320×568, 390×844, 430×932 and 844×390. Portrait and landscape JPEG ratios matched the preview at 0.75 and 1.333. Android 15 simulation exercised both frame ratios, one 47 mm equivalent stop, timer cycling, all seven gain values and both limits, and category placement with a Jelly Star layout in both orientations and a large portrait layout. No physical phone testing was performed.
