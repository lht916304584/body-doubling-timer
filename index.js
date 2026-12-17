/**
 * Zero-dependency global synchronized 25+5 Pomodoro / Body Doubling clock.
 * Powers https://virtualstudyrooms.com — Free camera-free pixel study library.
 */
export function getSyncSprintState(now = new Date(), sprintMin = 25, breakMin = 5) {
  const cycleMin = sprintMin + breakMin;
  const totalSec = now.getMinutes() * 60 + now.getSeconds();
  const cycleSec = cycleMin * 60;
  const pos = totalSec % cycleSec;
  const sprintSec = sprintMin * 60;
  if (pos < sprintSec) {
    return { phase: 'focus', secondsLeft: sprintSec - pos, progress: pos / sprintSec };
  }
  const breakPos = pos - sprintSec;
  const breakSec = breakMin * 60;
  return { phase: 'break', secondsLeft: breakSec - breakPos, progress: breakPos / breakSec };
}

export function formatMMSS(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
