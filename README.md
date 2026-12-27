# RetroJelly for iPhone

Open the hosted HTTPS link directly in Safari. Sign in if prompted. Tap Open camera and allow access. The beach is a sample photo until the camera starts. To install, use Safari’s Share → Add to Home Screen. A temporary preview can expire. For long-term use, host this entire directory at a stable HTTPS origin. No build or server-side media service is required. For desktop development run `python3 -m http.server 3000` in this directory and open http://localhost:3000.

Tap the label to advance, swipe right to go back, or swipe the two rows to browse categories and cameras. Tap the star beside the label to toggle a favorite. Zoom cycles through 1×, 1.2× and 1.5×. Enable Mic before recording if desired. The square stops recording. Turning the phone while recording keeps the original output frame dimensions. Backgrounding disables the video track and stops recording. RetroJelly reuses the session for up to a minute and checks for existing permission before automatic startup.

Keep saves locally in IndexedDB. Wait for the saved message before closing. Tap Save to Photos, then choose Save Image or Save Video in the iOS share sheet. Clearing site data, browser storage eviction or losing access to the preview origin can make the roll unavailable. Home Screen storage may be separate from Safari. The app sends no media to a server.

## Implementation

The Android 3.3.12 recipe data and GLSL are adapted in looks.js. app.js sets stock parameters and crops a regular video texture to 3:4 portrait or 4:3 landscape for photos and to the finder for video. A small luminance sample estimates low-light noise. Live uses the direct video feed. Tap Live to switch to Film for a processed preview. The WebGL canvas supplies the Film preview, JPEG at quality 0.97 and MediaRecorder stream. Output uses available video pixels with a long edge limit of 2560 for photos or 1280 for clips. No RAW capture or manual sensor settings. Torch, share, recording format and microphone depend on browser support. Sample image from [Unsplash](https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&q=90).

## Verification

Headless Chromium with touch emulation, software WebGL and simulated inputs rendered 32 distinct preset outputs. Solid dark and light frames and a contrasting bright strip exercised metering. A uniform gray JPEG retained grain. Checks included the permission denial message, favorites, zoom, portrait and landscape layouts, capture, recorded video and audio decoding, reload and confirmed deletion. The end-to-end test used a 640 × 480 simulated feed. These checks do not measure iPhone speed or camera quality.

On a physical iPhone, check front and rear lens selection, selfie mirroring, torch availability, bright windows and dim rooms, safe areas and rotation during capture. Verify Safari recording smoothness, audio sync, interruption recovery, saving to Photos, sharing and Home Screen launch. Try short clips first. Recording buffers the clip in memory.

## GitHub Pages

Serve this directory from the repository root on gh-pages. Use Settings → Pages → Deploy from a branch. Open the published link online once after adding to the Home Screen. Increment the cache version in sw.js whenever deploying changed files.
