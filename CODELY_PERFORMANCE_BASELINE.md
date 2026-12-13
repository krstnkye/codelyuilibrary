# Performance baseline

No invented measurements are recorded. Establish a baseline using fixed Chromium, hardware, network profile, registry size and cache state. Measure navigation/load timing, JS and data sizes, search latency, grid render time, preview initialization, font load, animation frame stability, route transitions and memory after a fixed browsing script. Where supported record LCP, CLS and interaction latency.

Repeat at 1,000/1,250/1,500/1,800/2,000/2,200 components. Set budgets only after the first measured baseline; fail the release when a repeated measurement exceeds the reviewed budget or shows unbounded memory growth.
