#pragma once
#include <stdbool.h>
#include <stdint.h>

// Only confirmed, unchanged fingerprints while screen-off qualify for backoff.
// Failures/empty scans/foreground/movement reset it, so stale state cannot hide
// resumed movement indefinitely. Cap at 60s to bound extra detection latency.
typedef struct { uint8_t stable; } scan_pacing_t;
static inline uint32_t scan_pacing_next(scan_pacing_t *p, bool off, bool stable) {
    if (!off || !stable) p->stable = 0;
    else if (p->stable < 3) p->stable++;
    return p->stable >= 3 ? 60000u : 30000u;
}

// Battery: Wi-Fi scanning (blocking, radio on) is the dominant idle cost. Once the
// screen has been off this long, stop scanning until a key press wakes the screen.
// Stamina/care timers do not depend on scans and keep running. `off_since_us` is
// the time the screen turned off; any value <= 0 means the screen is on.
#define SCAN_SCREEN_OFF_LIMIT_US (15LL * 60LL * 1000000LL)
static inline bool scan_pacing_idle_limit_reached(int64_t off_since_us, int64_t now_us) {
    return off_since_us > 0 && now_us >= off_since_us &&
           now_us - off_since_us >= SCAN_SCREEN_OFF_LIMIT_US;
}
