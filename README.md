# body-doubling-timer

Tiny, zero-dependency JavaScript utility for **global synchronized 25+5 body doubling clocks** — so everyone in a virtual study room starts and finishes their Pomodoro sprint at the exact same second without needing a backend timer server.

Built for [**VirtualStudyRooms.com**](https://virtualstudyrooms.com) — a free, zero-camera 16-bit pixel study library with ambient rain, barista tea bar, study poses, and printable Polaroid study receipts.

## Usage

```js
import { getSyncSprintState, formatMMSS } from './index.js';

const state = getSyncSprintState();
console.log(state.phase, formatMMSS(state.secondsLeft));
// => "focus" "18:42"
```

## Live Pixel Study Room

Try it live with no sign-up and no camera at **[https://virtualstudyrooms.com](https://virtualstudyrooms.com)**.

## License

MIT
