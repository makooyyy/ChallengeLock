import rules from '../data/verification-rules.json' with { type: 'json' };

// A capability, not a promise: a matching finished game and all counters are required.
export function verificationLabel(id, isDesktop, check) {
  if (!Object.hasOwn(rules, id)) return 'verifyManual';
  if (check?.status === 'manual') return 'verifyMissing';
  return isDesktop ? 'verifyStats' : 'verifyDesktop';
}

export function connectionLabels(state, current = false) {
  const { phase, api, logHealth } = state;
  let game = 'verifySearching';
  if (phase === 'interrupted') game = 'verifyInterrupted';
  else if (phase === 'ended' && current) game = 'verifyEnded';
  else if (logHealth === 'not-running') game = 'verifyStopped';
  else if (phase === 'playing') game = current ? 'verifyPlaying' : 'verifyLate';
  else if (['missing', 'stale'].includes(logHealth)) game = 'verifyNoLog';
  else if (['receiving', 'ready'].includes(logHealth)) game = 'verifyLobby';
  const history = {
    disabled: 'verifyOff',
    'no-account': 'verifySignIn',
    loading: 'verifyLoading',
    unavailable: 'verifyUnavailable',
    verified: current ? 'verifyReceived' : 'verifyEnabled',
    waiting: phase === 'ended' && current ? 'verifyWaiting' : 'verifyNoMatch',
    ready: 'verifyEnabled',
  }[api];
  return { game, history };
}
