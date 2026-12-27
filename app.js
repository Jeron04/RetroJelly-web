const $ = (s) => document.querySelector(s),
  canvas = $("canvas"),
  cam = $("#cam"),
  modal = $("dialog"),
  sample = new Image();
const paths = {
  start: "M3 6h4l2-3h6l2 3h4v14H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  roll: "M3 4h18v16H3z M3 17l6-6 4 4 3-3 5 5 M16 8h.1",
  flip: "M3 10a9 9 0 0 1 16-4l2 3 M21 4v5h-5 M21 14a9 9 0 0 1-16 4l-2-3 M3 20v-5h5",
  flash: "M14 2L4 14h7l-1 8 10-13h-7z",
};
for (const [id, d] of Object.entries(paths))
  $("#" + id).insertAdjacentHTML(
    "afterbegin",
    '<svg viewBox="0 0 24 24"><path d="' + d + '"/></svg>',
  );
let timer;
function notice(t) {
  let o = $("output");
  o.textContent = t;
  o.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (o.hidden = true), 3800);
}
let state = JSON.parse(
    localStorage.retro || '{"ids":[0,24],"stars":[],"mode":0}',
  ),
  z = 0,
  zoom = 1,
  front = false,
  stream,
  rec,
  mic = false,
  opening = false,
  dirty = true,
  noise = 0,
  prev = 0;
const current = () => state.ids[state.mode],
  category = (i) => (i < 24 ? FILM_STYLE[i] : TAPE_STYLE[i - 24]),
  favorite = (i) => state.stars.includes(i);
state.favoritesOnly ??= [false, false];
function presets(
  group = category(current()),
  stars = state.favoritesOnly[state.mode],
) {
  return looks
    .map((_, i) => i)
    .filter(
      (i) =>
        i >= 24 === Boolean(state.mode) &&
        (stars ? favorite(i) : category(i) === group),
    );
}
function renderChoices() {
  const m = state.mode,
    stars = state.favoritesOnly[m],
    active = current();
  function rail(selector, ids, selected, title, choose) {
    const box = $(selector);
    box.replaceChildren(
      ...ids.map((id) => {
        const button = document.createElement("button");
        button.textContent = title(id);
        button.className = id === selected ? "on" : "";
        button.setAttribute("aria-pressed", String(id === selected));
        button.onclick = () => {
          if (!rec && !opening) {
            choose(id);
            sync();
          }
        };
        return button;
      }),
    );
    const b = box.querySelector(".on");
    if (b)
      box.scrollLeft +=
        b.getBoundingClientRect().left -
        box.getBoundingClientRect().left -
        (box.clientWidth - b.offsetWidth) / 2;
  }
  rail(
    "#groups",
    [...(m ? [5, 6] : [0, 1, 2, 3, 4]), -1],
    stars ? -1 : category(active),
    (id) => (id === -1 ? "★ Favorites" : STYLES[id]),
    (id) => {
      const options = presets(id, id === -1);
      if (!options.length) return notice("Tap ☆ to favorite a camera first");
      state.favoritesOnly[m] = id === -1;
      if (!options.includes(active)) state.ids[m] = options[0];
    },
  );
  rail(
    "#cameras",
    presets(),
    active,
    (id) => looks[id][0],
    (id) => (state.ids[m] = id),
  );
  const star = $("#star");
  star.textContent = favorite(active) ? "★" : "☆";
  star.className = favorite(active) ? "on" : "";
  star.setAttribute("aria-pressed", String(favorite(active)));
  star.onclick = () => {
    if (rec || opening) return;
    state.stars = favorite(active)
      ? state.stars.filter((i) => i !== active)
      : [...state.stars, active];
    if (stars) {
      const remaining = presets();
      if (remaining.length) state.ids[m] = remaining[0];
      else state.favoritesOnly[m] = false;
    }
    sync();
  };
}
let live = true;
function layoutFinder() {
  const finder = $("#finder"),
    w = $("section").clientWidth,
    h = $("section").clientHeight;
  const a = state.mode
    ? w / h
    : matchMedia("(orientation: landscape)").matches
      ? 4 / 3
      : 3 / 4;
  finder.style.width = Math.min(w, h * a) + "px";
  finder.style.height = Math.min(h, w / a) + "px";
  cam.style.transform = "scale(" + (front ? -zoom : zoom) + "," + zoom + ")";
  $("section").classList.toggle("live", !!stream && live);
  canvas.tabIndex = stream && live ? 0 : -1;
  canvas.setAttribute("role", stream && live ? "button" : "img");
  canvas.setAttribute(
    "aria-label",
    stream && live ? "Expand film preview" : "Film preview",
  );
  $("#preview").hidden = !stream;
  $("#preview").textContent = live ? "Live" : "Film";
}
$("#preview").onclick = () => {
  live = !live;
  dirty = true;
  layoutFinder();
};
canvas.onclick = () => {
  if (stream && live) $("#preview").click();
};
canvas.onkeydown = (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    canvas.click();
  }
};
function sync() {
  layoutFinder();
  renderChoices();
  let i = current(),
    m = state.mode,
    [name, model] = looks[i];
  $("#label small").textContent = model.split(" ")[0];
  $("#label b").textContent = name;
  $("#label em").textContent = [presets().indexOf(i) + 1, presets().length]
    .map((n) => String(n).padStart(2, "0"))
    .join(" / ");
  $("#photo").className = m ? "" : "on";
  $("#video").className = m ? "on" : "";
  $("#mic").hidden = !m;
  $("#mic").textContent = mic ? "Mic on" : "Mic off";
  $("#shoot").className = m ? "movie" + (rec ? " busy" : "") : "";
  $("#shoot").ariaLabel = m
    ? rec
      ? "Stop recording"
      : "Record video"
    : "Take photo";
  dirty = true;
  localStorage.retro = JSON.stringify(state);
}
sync();
const gl = canvas.getContext("webgl", {
  alpha: false,
  preserveDrawingBuffer: true,
  antialias: false,
});
function program(fragment) {
  let p = gl.createProgram();
  for (let [kind, src] of [
    [
      gl.VERTEX_SHADER,
      "attribute vec2 pos; varying highp vec2 uv; void main(){uv=pos*.5+.5;gl_Position=vec4(pos,0.,1.);}",
    ],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    let s = gl.createShader(kind);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, "pos");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(p));
  return p;
}
if (!gl) {
  $("#hint").textContent = "WebGL is required. Enable it and reload.";
  throw Error("WebGL unavailable");
}
const programs = [program(film), program(tape)];
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(
  gl.ARRAY_BUFFER,
  new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
  gl.STATIC_DRAW,
);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const tex = gl.TEXTURE_2D;
gl.bindTexture(tex, gl.createTexture());
gl.texParameteri(tex, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
for (let key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
  gl.texParameteri(tex, key, gl.CLAMP_TO_EDGE);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
const meter = document
  .createElement("canvas")
  .getContext("2d", { willReadFrequently: true });
meter.canvas.width = meter.canvas.height = 16;
const stocks = {
  0: [0.42, 0.068, 1.85, 0.012],
  1: [0.51, 0.052, 2.12, 0.023],
  3: [0.31, 0.079, 1.96, 0],
  8: [0.18, 0.025, 2.24, 0],
  6: [0.38, 0.023, 2.68, 0.006],
  14: [0.43, 0.045, 2.22, 0],
  20: [0.39, 0.048, 2.18, -0.005],
};
stocks[17] = stocks[3];
const copy = document
  .createElement("canvas")
  .getContext("2d", { alpha: false });
function draw(now = performance.now(), full = false) {
  const src = stream ? cam : sample,
    W = stream ? cam.videoWidth : sample.naturalWidth,
    H = stream ? cam.videoHeight : sample.naturalHeight;
  if (!W || !H || (stream && cam.readyState < 2)) return false;
  const small = stream && live && !full && !rec && !opening;
  const m = state.mode,
    i = current(),
    [, , , pitch, ...r] = looks[i],
    p = programs[m];
  const a = rec
      ? canvas.width / canvas.height
      : m
        ? $("section").clientWidth / $("section").clientHeight
        : matchMedia("(orientation: landscape)").matches
          ? 4 / 3
          : 3 / 4,
    ratio = (a * H) / W,
    x = Math.min(1, ratio) / zoom,
    y = Math.min(1, 1 / ratio) / zoom;
  const unit = m ? 2 : a > 1 ? 6 : 8;
  const h =
      unit *
      Math.max(
        1,
        Math.floor(
          Math.min(
            H,
            W / a,
            (small ? 320 : m ? 1280 : full || !stream ? 2560 : 960) /
              Math.max(1, a),
          ) / unit,
        ),
      ),
    w = 2 * Math.round((h * a) / 2);
  if (!rec && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.useProgram(p);
  const set = (name, ...v) =>
    gl["uniform" + v.length + "fv"](gl.getUniformLocation(p, name), v);
  set("fit", front && stream ? -x : x, y);
  if (m) {
    set("size", 640 * Math.min(1, a), 640 * Math.min(1, 1 / a));
    set("format", i - 24);
    set("wear", pitch);
    set("t", Math.floor(now / 33) % 4096);
  } else {
    if (now - prev > 300 || dirty) {
      meter.drawImage(
        src,
        (W * (1 - x)) / 2,
        (H * (1 - y)) / 2,
        W * x,
        H * y,
        0,
        0,
        16,
        16,
      );
      let data = meter.getImageData(0, 0, 16, 16).data,
        sum = 0;
      for (let k = 0; k < data.length; k += 4)
        sum += (data[k] + 2 * data[k + 1] + data[k + 2]) / 4;
      noise +=
        (Math.max(0, Math.min(1, (108 - sum / 256) / 90)) - noise) *
        (dirty ? 1 : 0.44);
      prev = now;
    }
    let lift = 0.4 * Math.max(0, Math.min(...r.slice(3, 6)));
    for (let k = 0; k < 3; k++) {
      r[k] += lift / 155;
      r[k + 3] = r[k + 3] < 0 ? r[k + 3] * 0.78 : r[k + 3] - lift;
    }
    set(
      "stock",
      ...(category(i) === 4
        ? [0, 0, pitch < 540 ? 1 : 2.4, 0]
        : stocks[i] || [0.33, 0.042, 2.36, 0]),
    );
    set("gain", ...r.slice(0, 3));
    set("bias", ...r.slice(3, 6));
    set("style", ...r.slice(6));
    set(
      "grainSize",
      Math.round(pitch * Math.max(1, a)),
      Math.round(pitch * Math.max(1, 1 / a)),
    );
    set("digital", +(pitch < 540));
    set("sensorNoise", noise);
    set("grainNoise", noise);
  }
  if (stream) {
    const scale = Math.min(
      1,
      (small ? 400 : full ? 2560 : m ? 1280 : 960) / Math.max(W, H),
    );
    const cw = Math.round(W * scale),
      ch = Math.round(H * scale);
    if (copy.canvas.width !== cw || copy.canvas.height !== ch) {
      copy.canvas.width = cw;
      copy.canvas.height = ch;
    }
    copy.drawImage(cam, 0, 0, cw, ch);
  }
  gl.texImage2D(
    tex,
    0,
    gl.RGBA,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    stream ? copy.canvas : src,
  );
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  dirty = false;
  return true;
}
let last = 0,
  lastFrame = 0,
  lastMedia = -1,
  lastRestart = -Infinity;
function monitor() {
  lastFrame = performance.now();
  lastMedia = -1;
}
function recover() {
  if (!stream || document.hidden || opening) return;
  const now = performance.now();
  if (rec || now - lastRestart < 12000) {
    pause("Camera interrupted. Tap to resume.");
    return;
  }
  lastRestart = now;
  pause("Camera interrupted. Tap to resume.");
  resumeGranted();
}
setInterval(() => {
  if (!stream || document.hidden || opening) return;
  const track = stream.getVideoTracks()[0];
  if (
    track.readyState === "ended" ||
    ((track.muted || cam.readyState < 2 || cam.paused) &&
      performance.now() - lastFrame > 3500)
  )
    return recover();
  if (cam.paused && !track.muted) cam.play().catch(() => {});
}, 500);
function frame(t) {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  if (stream && cam.readyState >= 2 && cam.currentTime !== lastMedia) {
    lastMedia = cam.currentTime;
    lastFrame = t;
  }
  if (modal.open || (stream && opening && !rec)) return;
  if (stream && live && !rec && !dirty && t - last < 160) return;
  if (dirty || ((stream || state.mode) && t - last >= (state.mode ? 30 : 48))) {
    last = t;
    try {
      draw(t);
    } catch {
      if (stream) {
        live = true;
        layoutFinder();
        if (rec) rec.stop();
      }
    }
  }
}
sample.src = "coast.jpg";
new ResizeObserver(() => {
  dirty = true;
  layoutFinder();
}).observe($("section"));
requestAnimationFrame(frame);
const stopTracks = (s) => s?.getTracks().forEach((t) => t.stop());
function pause(msg) {
  if (rec?.state === "recording") rec.stop();
  stopTracks(stream);
  stream = null;
  layoutFinder();
  cam.srcObject = null;
  $("#gate").hidden = false;
  $("#flash").hidden = true;
  $("#hint").textContent = msg;
  dirty = true;
}
async function start() {
  if (opening || rec) return;
  opening = true;
  pause("Starting camera…");
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw Error();
    const s = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: front ? "user" : "environment" },
        width: { ideal: 1920 },
        height: { ideal: 1440 },
      },
    });
    if (document.hidden) {
      stopTracks(s);
      return;
    }
    stream = s;
    cam.muted = true;
    cam.playsInline = true;
    cam.srcObject = s;
    let timeout;
    try {
      await Promise.race([
        cam.play(),
        new Promise((_, reject) => {
          timeout = setTimeout(() => reject(Error("Playback timeout")), 5000);
        }),
      ]);
    } finally {
      clearTimeout(timeout);
    }
    if (stream !== s) return;
    monitor(s);
    localStorage.cameraOpened = "yes";
    let track = s.getVideoTracks()[0],
      side = track.getSettings().facingMode;
    if (side && front !== (side === "user"))
      notice("Requested camera unavailable");
    if (side) front = side === "user";
    track.onended = () => {
      if (stream === s) recover();
    };
    track.onunmute = () => {
      if (stream === s) cam.play().catch(() => {});
    };
    $("#flash").hidden = !track.getCapabilities?.().torch;
    $("#flash").className = "";
    layoutFinder();
    $("#gate").hidden = true;
    dirty = true;
  } catch (e) {
    pause(
      e.name === "NotAllowedError"
        ? "Allow Camera in Safari website settings, then retry."
        : "Camera unavailable. Close other camera apps and retry over HTTPS.",
    );
  } finally {
    opening = false;
  }
}
$("#start").onclick = start;
// Never trigger a permission prompt on load or automatic recovery.
async function resumeGranted() {
  if (
    stream ||
    opening ||
    rec ||
    document.hidden ||
    gl.isContextLost() ||
    localStorage.cameraOpened !== "yes"
  )
    return;
  let permission;
  try {
    permission = await navigator.permissions.query({ name: "camera" });
  } catch {
    return;
  }
  if (
    permission.state === "granted" &&
    !stream &&
    !document.hidden &&
    !modal.open
  )
    start();
}
let releaseTimer;
document.onvisibilitychange = () => {
  clearTimeout(releaseTimer);
  if (document.hidden) {
    if (rec?.state === "recording") rec.stop();
    if (!stream) return;
    const s = stream;
    s.getVideoTracks().forEach((track) => (track.enabled = false));
    releaseTimer = setTimeout(() => {
      if (document.hidden && stream === s) pause("Tap to resume camera");
    }, 60000);
  } else if (stream) {
    stream.getVideoTracks().forEach((track) => (track.enabled = true));
    lastFrame = performance.now();
    cam.play().catch(() => {});
    dirty = true;
  } else resumeGranted();
};
window.onpagehide = () => {
  clearTimeout(releaseTimer);
  pause("Tap to resume camera");
};
window.onpageshow = resumeGranted;
$("#flash").onclick = async (e) => {
  let b = e.currentTarget;
  try {
    await stream
      .getVideoTracks()[0]
      .applyConstraints({ advanced: [{ torch: !b.className }] });
    b.className = b.className ? "" : "on";
  } catch {
    notice("Torch unavailable");
  }
};
$("#flip").onclick = () => {
  if (rec || opening) return;
  front = !front;
  start();
};
$("#zoom").onclick = (e) => {
  zoom = [1, 1.2, 1.5][(z = (z + 1) % 3)];
  layoutFinder();
  e.target.textContent = zoom + "×";
  dirty = true;
};
$("#mic").onclick = () => {
  if (!rec && !opening) {
    mic = !mic;
    sync();
  }
};
const format = () =>
  window.MediaRecorder &&
  canvas.captureStream &&
  ["video/mp4", "video/webm;codecs=vp8,opus", "video/webm"].find((t) =>
    MediaRecorder.isTypeSupported(t),
  );
for (let m of [0, 1])
  $(m ? "#video" : "#photo").onclick = () => {
    if (rec || opening) return;
    state.mode = m;
    sync();
    if (m && !format()) notice("Video recording unsupported in this browser");
  };
const label = $("#label");
let down,
  wheelTime = -Infinity;
label.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  down = e;
  label.setPointerCapture(e.pointerId);
};
label.onpointercancel = () => (down = null);
label.onpointerup = (e) => {
  if (down?.pointerId !== e.pointerId) return;
  const dx = e.clientX - down.clientX,
    dy = e.clientY - down.clientY;
  down = null;
  if (Math.abs(dy) > Math.max(10, Math.abs(dx))) return;
  if (Math.abs(dx) < 10 || Math.abs(dx) >= 22)
    cycle(dx > 0 && dx >= 22 ? -1 : 1);
};
label.onclick = (e) => {
  if (!e.detail && !e.pointerType) cycle(1);
};
label.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta && e.timeStamp - wheelTime > 220) cycle(Math.sign(delta));
    wheelTime = e.timeStamp;
  },
  { passive: false },
);
function cycle(d) {
  if (rec) return;
  let m = state.mode,
    list = presets();
  state.ids[m] =
    list[(list.indexOf(current()) + d + list.length) % list.length];
  sync();
}
let urls = [];
function url(blob) {
  let u = URL.createObjectURL(blob);
  urls.push(u);
  return u;
}
function show(title, html, exit = () => modal.close()) {
  urls.splice(0).forEach((u) => URL.revokeObjectURL(u));

  modal.innerHTML =
    '<div class="bar"><h2>' +
    title +
    '</h2><button id="close">Close</button></div>' +
    html;
  $("#close").onclick = exit;
  modal.oncancel = (e) => {
    e.preventDefault();
    exit();
  };
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
modal.onclose = () => {
  urls.splice(0).forEach((u) => URL.revokeObjectURL(u));
  dirty = true;
};
function store(action, value) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("retrojelly", 1);
    req.onupgradeneeded = () =>
      req.result.createObjectStore("roll", { keyPath: "id" });
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result,
        tx = db.transaction(
          "roll",
          action === "getAll" ? "readonly" : "readwrite",
        ),
        table = tx.objectStore("roll"),
        q = action === "getAll" ? table.getAll() : table[action](value);
      tx.oncomplete = () => {
        db.close();
        resolve(q.result);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
let filter = "";
async function gallery() {
  let items;
  try {
    items = (await store("getAll")).reverse();
  } catch {
    return notice("Local storage unavailable");
  }
  if (!items.some((s) => String(s.preset) === filter)) filter = "";
  show(
    "Local roll",
    '<select aria-label="Filter by preset"><option value="">Every preset</option>' +
      [...new Set(items.map((s) => s.preset))]
        .map((i) => '<option value="' + i + '">' + looks[i][0] + "</option>")
        .join("") +
      '</select><div class="gallery grid"></div><small>Clearing site data can erase this roll. Save copies to Photos to keep them permanently.</small>',
  );
  $("select").value = filter;
  $("select").onchange = (e) => {
    filter = e.target.value;
    gallery();
  };
  if (!items.length)
    $(".gallery").textContent = "Your kept photos and videos will appear here.";
  for (let s of items) {
    if (filter && +filter !== s.preset) continue;
    let b = document.createElement("button"),
      v = s.preset >= 24;
    b.innerHTML =
      (v
        ? '<video muted playsinline preload="metadata"></video>'
        : '<img loading="lazy">') +
      (v ? "▶ " : "") +
      looks[s.preset][0];
    b.firstChild.src = url(s.blob) + (v ? "#t=0.1" : "");
    b.onclick = () => review(s, true);
    $(".gallery").append(b);
  }
}
$("#roll").onclick = () => {
  if (!rec) gallery();
};
function review(s, saved = false) {
  const { blob, preset, id } = s,
    v = preset >= 24,
    ext = v ? (blob.type.includes("mp4") ? "mp4" : "webm") : "jpg";
  const file = new File([blob], "RetroJelly-" + id + "." + ext, {
    type: blob.type.split(";")[0],
  });
  function remove() {
    if (confirm("Delete this " + (v ? "video" : "photo") + "?")) {
      if (saved)
        store("delete", id)
          .then(gallery)
          .catch(() => alert("Could not delete file"));
      else modal.close();
    }
  }
  show(
    looks[preset][0],
    (v
      ? '<video playsinline controls class="print"></video>'
      : '<img class="print ' + (saved ? "" : "reveal") + '">') +
      '<div class="bar"><button id="del">Delete</button><button class="primary" id="save">Save to Photos</button>' +
      (saved ? "" : '<button id="keep">Keep</button>') +
      '</div><small id="saveHint"></small>' +
      (saved ? "" : "<br><small>Keep saves a copy in RetroJelly only.</small>"),
    saved ? gallery : remove,
  );
  let u = url(blob);
  $(".print").src = u;
  $("#del").onclick = remove;
  const save = $("#save"),
    hint = $("#saveHint");
  const payload = { files: [file] };
  function fallback() {
    save.textContent = v ? "Open video" : "Open photo";
    hint.textContent = v
      ? "Open the video in Safari and use Share → Save Video if available."
      : "Touch and hold the photo and choose Save to Photos.";
    save.onclick = () => window.open(u, "_blank", "noopener");
  }
  if (navigator.share && (!navigator.canShare || navigator.canShare(payload))) {
    hint.textContent =
      "In the share sheet, choose " + (v ? "Save Video." : "Save Image.");
    save.onclick = async () => {
      try {
        await navigator.share(payload);
        if (!saved && save.isConnected) {
          $("#close").textContent = "Done";
          $("#close").onclick = () => modal.close();
        }
      } catch (error) {
        if (error.name !== "AbortError") fallback();
      }
    };
  } else fallback();
  if (!saved)
    $("#keep").onclick = async () => {
      try {
        await store("put", s);
        modal.close();
        notice("Saved to local roll");
      } catch {
        alert("Unable to save locally. Try saving to Photos.");
      }
    };
}
$("#shoot").onclick = async () => {
  if (opening) return;
  if (rec) {
    if (rec.state === "recording") rec.stop();
    return;
  }
  if (!stream) return start();
  if (cam.paused || cam.readyState < 2) {
    recover();
    return notice("Reconnecting camera…");
  }
  if (!draw(performance.now(), true)) return notice("Camera starting…");
  const preset = current(),
    id = Date.now();
  if (!state.mode) {
    opening = true;
    canvas.toBlob(
      (blob) => {
        opening = false;
        if (blob) review({ id, preset, blob });
        else notice("Photo capture failed");
      },
      "image/jpeg",
      0.97,
    );
    return;
  }
  let mimeType = format(),
    audio,
    out;
  if (!mimeType) return notice("Video recording unavailable in this browser");
  opening = true;
  try {
    if (mic) audio = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!stream || document.hidden) throw Error();
    out = canvas.captureStream(30);
    if (audio) out.addTrack(audio.getAudioTracks()[0]);
    let chunks = [],
      r = new MediaRecorder(out, { mimeType, videoBitsPerSecond: 6000000 });
    r.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    r.onerror = () => notice("Recording interrupted");
    r.onstop = () => {
      stopTracks(out);
      rec = null;
      sync();
      if (chunks.length)
        review({
          id,
          preset,
          blob: new Blob(chunks, { type: r.mimeType || mimeType }),
        });
      else notice("No video captured. Try a longer clip.");
    };
    r.start();
    rec = r;
    sync();
  } catch (e) {
    stopTracks(audio);
    stopTracks(out);
    notice(
      mic
        ? "Recording unavailable. Try Mic off."
        : "Recording unavailable on this device",
    );
  } finally {
    opening = false;
  }
};
canvas.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  pause("Graphics interrupted. Tap to reload.");
  $("#start").onclick = () => location.reload();
});
if ("serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js", { updateViaCache: "none" })
    .catch(() => notice("Offline mode unavailable"));
