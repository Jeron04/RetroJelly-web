# RetroJelly for iPhone

Open the hosted HTTPS link directly in Safari. Sign in if prompted. Tap Open camera and allow access. The beach is a sample photo until the camera starts. To install, use Safari’s Share → Add to Home Screen. A temporary preview can expire. For long-term use, host this entire directory at a stable HTTPS origin. No build or server-side media service is required. For desktop development run `python3 -m http.server 3000` in this directory and open http://localhost:3000.

Tap the current category to open its menu. Tap the model label to open that category’s camera list. Swipe the label or viewfinder to cycle through cameras. The camera finish changes automatically. A line under a control means it is active. Tap the star beside the label to toggle a favorite. Zoom cycles through 1×, 1.2× and 1.5×. Enable Mic before recording if desired. The square stops recording. Turning the phone while recording keeps the original output frame dimensions. Backgrounding disables the video track and stops recording. RetroJelly reuses the session for up to a minute and checks for existing permission before automatic startup.

On iPhone, tap Save to Photos and choose Save Image or Save Video. For half-frame models, the first exposure stays in memory until the second shot or a reload. Android keeps its native gallery. For local transfers, use LocalSend on both phones and select files in DCIM/RetroJelly on Android.

## Implementation

The live photo viewfinder and still capture share a WebGL shader, framing, film profile, and exposure meter. The live pass uses a small texture, simplified grain, and adaptive resolution. The shutter uses the full capture path. A native video fallback keeps the camera usable if rendering stalls. Video recording uses a separate tape shader. No camera frames are uploaded.

## Verification

Run the scripts in calibration from the web directory of the source bundle. Use match446.py for preview and still comparisons, native.py for guide placement and mode switching, and auto443.py for two-frame capture.

On a physical iPhone, check front and rear lens selection, selfie mirroring, torch availability, bright windows and dim rooms, safe areas and rotation during capture. Verify Safari recording smoothness, audio sync, interruption recovery, saving to Photos, sharing and Home Screen launch. Try short clips first. Recording buffers the clip in memory.

## GitHub Pages

Serve this directory from the repository root on gh-pages. Use Settings → Pages → Deploy from a branch. Open the published link online once after adding to the Home Screen. Increment the cache version in sw.js whenever deploying changed files.
