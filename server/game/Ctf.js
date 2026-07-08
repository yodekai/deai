// server/game/Ctf.js — Capture the Flag scene logic.
// Runs in a far-off coordinate region; the GameRoom snapshot partition isolates it.
'use strict';
const C = require('../../shared/constants');

const F = C.CTF;

class Ctf {
  constructor(io) {
    this.io = io;
    this.scores = { red: 0, blue: 0 };
    // flag state: 'home' | 'carried' | 'dropped'
    this.flags = {
      red:  { state: 'home', x: F.redFlagHome.x,  y: F.redFlagHome.y,  carrier: null },
      blue: { state: 'home', x: F.blueFlagHome.x, y: F.blueFlagHome.y, carrier: null },
    };
    this.winner = null;
    this._msgT = 0;
  }

  // assign the smaller team
  pickTeam(players) {
    let r = 0, b = 0;
    for (const p of players) { if (p.scene === 'ctf') { if (p.ctfTeam === 'red') r++; else if (p.ctfTeam === 'blue') b++; } }
    return r <= b ? 'red' : 'blue';
  }

  spawnFor(team) {
    const arr = team === 'red' ? F.redSpawns : F.blueSpawns;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  _drop(flagKey, x, y) {
    const fl = this.flags[flagKey];
    fl.state = 'dropped'; fl.x = x; fl.y = y; fl.carrier = null;
  }
  _returnHome(flagKey) {
    const fl = this.flags[flagKey];
    const home = flagKey === 'red' ? F.redFlagHome : F.blueFlagHome;
    fl.state = 'home'; fl.x = home.x; fl.y = home.y; fl.carrier = null;
  }

  // Called when a carrier dies or leaves — drop their flag where they fell.
  onCarrierGone(player) {
    for (const key of ['red', 'blue']) {
      if (this.flags[key].carrier === player.id) this._drop(key, player.x, player.y);
    }
  }

  _sys(text, color) { this.io.emit('chat', { system: true, text, color: color || '#cfe6f0' }); }

  // Main tick — pickups, returns, captures. `players` = iterable of CTF-scene players.
  tick(dt, players) {
    if (this.winner) return;
    const list = [];
    for (const p of players) if (p.scene === 'ctf' && p.alive) list.push(p);

    for (const p of list) {
      const enemyKey = p.ctfTeam === 'red' ? 'blue' : 'red';
      const ownKey   = p.ctfTeam;
      const ef = this.flags[enemyKey];
      const of = this.flags[ownKey];

      // Grab enemy flag (home or dropped) by touching it
      if (ef.state !== 'carried' && ef.carrier == null) {
        if (Math.hypot(p.x - ef.x, p.y - ef.y) < 34) {
          ef.state = 'carried'; ef.carrier = p.id;
          this._sys(`⚑ ${p.name} grabbed the ${enemyKey} flag!`, enemyKey === 'red' ? '#e06060' : '#60a0e0');
        }
      }
      // Touch your OWN dropped flag → returns it home
      if (of.state === 'dropped' && Math.hypot(p.x - of.x, p.y - of.y) < 34) {
        this._returnHome(ownKey);
        this._sys(`⚑ ${p.name} returned the ${ownKey} flag`, '#a0e0c0');
      }
      // Carrying the enemy flag into your base — score, but ONLY if your own flag is home
      if (ef.carrier === p.id) {
        const base = p.ctfTeam === 'red' ? F.redBase : F.blueBase;
        const inBase = p.x > base.x && p.x < base.x + base.w && p.y > base.y && p.y < base.y + base.h;
        if (inBase && of.state === 'home') {
          this.scores[p.ctfTeam]++;
          this._returnHome(enemyKey);
          this._sys(`⚑ ${p.name} CAPTURED! ${p.ctfTeam.toUpperCase()} ${this.scores.red}–${this.scores.blue}`, '#ffd080');
          this.io.emit('ctfCapture', { team: p.ctfTeam, scores: this.scores });
          if (this.scores[p.ctfTeam] >= F.scoreToWin) {
            this.winner = p.ctfTeam;
            this._sys(`🏆 ${p.ctfTeam.toUpperCase()} WINS CAPTURE THE FLAG!`, '#ffd080');
            this._resetT = 6;
          }
        }
      }
      // Carrier keeps the flag glued to them
      if (ef.carrier === p.id) { ef.x = p.x; ef.y = p.y; }
    }

    if (this._resetT) { this._resetT -= dt; if (this._resetT <= 0) this._fullReset(); }
  }

  _fullReset() {
    this.scores = { red: 0, blue: 0 };
    this._returnHome('red'); this._returnHome('blue');
    this.winner = null; this._resetT = 0;
    this.io.emit('ctfReset', {});
  }

  snap() {
    return {
      scores: this.scores,
      winner: this.winner,
      flags: {
        red:  { state: this.flags.red.state,  x: Math.round(this.flags.red.x),  y: Math.round(this.flags.red.y),  carrier: this.flags.red.carrier },
        blue: { state: this.flags.blue.state, x: Math.round(this.flags.blue.x), y: Math.round(this.flags.blue.y), carrier: this.flags.blue.carrier },
      },
    };
  }
}

module.exports = Ctf;
