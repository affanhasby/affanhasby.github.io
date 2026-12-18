"""Original city-lounge score for the business district, rendered once per mood.

One harmony, two arrangements: a daytime bossa with the full groove, and a night
version that drops the percussion, slows down and lets the mallets ring. The
harmony, melody and groove are original — no sampled, transcribed or quoted
soundtrack material.

Render with NumPy:  python scripts/build-ambient.py
"""
import math, shutil, subprocess, wave
from pathlib import Path
import numpy as np

SR = 22050

# Eight bars in F: Fmaj9 · Dm7 · Gm7 · C13 · Am7 · D7b9 · Gm7 · C13.
# VOICINGS is what the mallets strike; TONES is every pitch class the bar allows.
VOICINGS = [(60, 64, 67, 69), (60, 65, 69, 72), (58, 62, 65, 70), (58, 62, 64, 69),
            (60, 64, 67, 72), (60, 63, 66, 69), (58, 62, 65, 70), (58, 62, 64, 69)]
TONES = [{5, 9, 0, 4, 7}, {2, 5, 9, 0, 4}, {7, 10, 2, 5, 9}, {0, 4, 7, 10, 2, 9},
         {9, 0, 4, 7}, {2, 6, 9, 0, 3}, {7, 10, 2, 5, 9}, {0, 4, 7, 10, 2, 9}]
ROOTS = [41, 38, 43, 36, 45, 38, 43, 36]
MELODY = [[(0.5, 69), (1.0, 72), (2.0, 76), (3.5, 79)],
          [(0.0, 77), (1.5, 74), (2.5, 72), (3.5, 69)],
          [(0.5, 70), (1.5, 74), (2.5, 77), (3.5, 74)],
          [(0.0, 76), (1.0, 74), (2.0, 72), (3.0, 70)],
          [(0.5, 72), (1.5, 76), (2.5, 79), (3.5, 76)],
          [(0.0, 78), (1.0, 75), (2.0, 74), (3.0, 72)],
          [(0.5, 70), (1.5, 69), (2.5, 74), (3.5, 77)],
          [(0.0, 76), (1.5, 74), (2.5, 72), (3.25, 69)]]

for i in range(8):
    assert all(m % 12 in TONES[i] for _, m in MELODY[i]), f'bar {i}: lead leaves the chord'
    assert all(v % 12 in TONES[i] for v in VOICINGS[i]), f'bar {i}: voicing leaves the chord'
    assert ROOTS[i] % 12 in TONES[i], f'bar {i}: bass root leaves the chord'
    assert (ROOTS[i] + 7) % 12 in TONES[i], f'bar {i}: bass fifth leaves the chord'

# Each mood is the same eight bars under a different arrangement.
DAY = dict(
    name='day', bpm=96, bars=32, target_rms=0.165,
    comp=((0.0, 0.075), (1.5, 0.050), (2.5, 0.062), (3.5, 0.045)),   # bossa push
    mallet_decay=1.15, mallet_room=0.11, tremolo=(0.13, 4.6),
    bass=((0.0, 0, 0.62, 0.100), (1.5, 7, 0.42, 0.062), (2.0, 0, 0.50, 0.075)),
    approach=(3.5, 0.30, 0.048),
    lead_sections=(1, 3), lead_level=0.085, lead_room=0.16,
    shaker=0.150, rim=(0.105, 0.078), kick=(0.150, 0.100),
)
NIGHT = dict(
    name='night', bpm=78, bars=16, target_rms=0.125,
    comp=((0.0, 0.062), (2.5, 0.046)),
    mallet_decay=1.90, mallet_room=0.19, tremolo=(0.09, 3.4),
    bass=((0.0, 0, 0.85, 0.088), (2.0, 7, 0.70, 0.052)),
    approach=None,
    lead_sections=(1,), lead_level=0.070, lead_room=0.24,
    shaker=0.0, rim=None, kick=None,
)


def build(spec):
    bpm, bars = spec['bpm'], spec['bars']
    beat = 60 / bpm
    bar_length = 4 * beat
    n = round(bars * bar_length * SR)
    mix = np.zeros((n, 2), dtype=np.float64)
    rng = np.random.default_rng(419)

    def add(target, signal, offset):
        """Add `signal` at `offset`, wrapping past the end so the loop is seamless."""
        offset %= n
        end = offset + len(signal)
        if end <= n:
            target[offset:end] += signal
        else:
            split = n - offset
            target[offset:] += signal[:split]
            target[: end - n] += signal[split:]

    def put(signal, start, pan=0.0, room=0.10):
        left = math.sqrt((1 - pan) / 2)
        right = math.sqrt((1 + pan) / 2)
        base = round(start * SR)
        for channel, level in enumerate((left, right)):
            add(mix[:, channel], signal * level, base)
            # Three taps stand in for a small room. They wrap too, so the tail
            # of the last bar decays over the first one.
            cross = right if channel == 0 else left
            for delay, amount in ((0.089, room), (0.157, room * 0.62), (0.293, room * 0.34)):
                add(mix[:, channel], signal * amount * cross, base + round((delay + channel * 0.011) * SR))

    def hz(midi):
        return 440 * 2 ** ((midi - 69) / 12)

    def mallet(start, midi, length, amp, pan=0.0):
        """Vibraphone bar: wooden attack, inharmonic partials, slow tremolo."""
        t = np.arange(round(length * SR)) / SR
        f = hz(midi)
        decay = spec['mallet_decay']
        depth, rate = spec['tremolo']
        v = (np.sin(2 * np.pi * f * t) * np.exp(-t / decay)
             + 0.36 * np.sin(2 * np.pi * 4.0 * f * t) * np.exp(-t / (decay * 0.23))
             + 0.14 * np.sin(2 * np.pi * 9.2 * f * t) * np.exp(-t / 0.09))
        shape = (1 + depth * np.sin(2 * np.pi * rate * t)) * (1 - np.exp(-t / 0.0035))
        put(v * shape * amp, start, pan, spec['mallet_room'])

    def bass(start, midi, length, amp):
        t = np.arange(round(length * SR)) / SR
        f = hz(midi)
        v = (np.sin(2 * np.pi * f * t) + 0.22 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.18)) * np.exp(-t / 0.5)
        shape = (1 - np.exp(-t / 0.008)) * np.clip((length - t) / 0.06, 0, 1)
        put(v * shape * amp, start, 0.0, 0.045)

    def lead(start, midi, length, amp):
        """Soft rounded voice; vibrato only arrives once the note has settled."""
        t = np.arange(round(length * SR)) / SR
        vibrato = 1 + 0.004 * np.sin(2 * np.pi * 5.1 * t) * np.clip(t / 0.25, 0, 1)
        phase = 2 * np.pi * hz(midi) * np.cumsum(vibrato) / SR
        v = np.sin(phase) + 0.22 * np.sin(2 * phase) * np.exp(-t / 0.5) + 0.06 * np.sin(3 * phase)
        attack = np.sin(np.clip(t / 0.05, 0, 1) * np.pi / 2) ** 2
        release = np.sin(np.clip((length - t) / 0.14, 0, 1) * np.pi / 2) ** 2
        put(v * attack * release * np.exp(-t / 2.2) * amp, start, 0.18, spec['lead_room'])

    def noise_band(length, centre, width):
        """A noise burst with its energy parked around `centre` Hz. Plain white
        noise sits mostly at the top of the band, where the output filter
        removes it, so shaping here is what keeps the percussion audible."""
        count = round(length * SR)
        f = np.fft.rfftfreq(count, 1 / SR)
        return np.fft.irfft(np.fft.rfft(rng.normal(0, 1, count))
                            * np.exp(-0.5 * ((f - centre) / width) ** 2), n=count)

    def perc(start, kind, amp):
        if kind == 'kick':
            t = np.arange(round(0.22 * SR)) / SR
            v = np.sin(2 * np.pi * (50 * t + 40 * 0.03 * (1 - np.exp(-t / 0.03)))) * np.exp(-t / 0.055)
            pan, room = 0.0, 0.02
        elif kind == 'shaker':
            t = np.arange(round(0.085 * SR)) / SR
            v = noise_band(0.085, 6000, 2600) * np.exp(-t / 0.022)
            v /= np.max(np.abs(v))
            pan, room = 0.34, 0.06
        else:  # brushed rim, the quiet backbeat
            t = np.arange(round(0.16 * SR)) / SR
            v = noise_band(0.16, 2400, 1500) * np.exp(-t / 0.030)
            v /= np.max(np.abs(v))
            v += 0.45 * np.sin(2 * np.pi * 320 * t) * np.exp(-t / 0.028)
            pan, room = -0.28, 0.10
        put(v * np.clip(t / 0.002, 0, 1) * amp, start, pan, room)

    for bar in range(bars):
        start = bar * bar_length
        section = bar // 8
        idx = bar % 8

        for at, level in spec['comp']:
            # Rolling the voicing by a few milliseconds reads as struck bars
            # rather than one block chord.
            for j, midi in enumerate(VOICINGS[idx]):
                mallet(start + at * beat + j * 0.013, midi, spec['mallet_decay'] * 1.1,
                       level * (0.8 if section == 2 else 1.0), pan=-0.30)

        for at, interval, length, level in spec['bass']:
            bass(start + at * beat, ROOTS[idx] + interval, length, level)
        if spec['approach']:
            # Lean chromatically into whatever root comes next.
            at, length, level = spec['approach']
            bass(start + at * beat, ROOTS[(idx + 1) % 8] + (1 if rng.random() < 0.5 else -1), length, level)

        # The lead sits out on the other passes so the groove gets room to breathe.
        if section in spec['lead_sections']:
            for at, midi in MELODY[idx]:
                lead(start + at * beat, midi, 0.90 * (96 / bpm), spec['lead_level'])

        if spec['shaker']:
            for at in (0.0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5):
                accent = 1.0 if at % 1.0 == 0.5 else 0.55      # lift the offbeats
                perc(start + at * beat, 'shaker', spec['shaker'] * accent)
        if spec['rim'] and section != 0:
            perc(start + 1.5 * beat, 'rim', spec['rim'][0])
            perc(start + 3.0 * beat, 'rim', spec['rim'][1])
        if spec['kick']:
            perc(start, 'kick', spec['kick'][0])
            perc(start + 2.5 * beat, 'kick', spec['kick'][1])

    # Remove DC, then shelve off the very top so the shaker stays airy but never hissy.
    mix -= mix.mean(axis=0)
    freq = np.fft.rfftfreq(n, 1 / SR)
    mix = np.fft.irfft(np.fft.rfft(mix, axis=0) * (1 / np.sqrt(1 + (freq / 8200) ** 8))[:, None], n=n, axis=0)

    # Aim for a steady level, then round the peaks instead of clipping them.
    # Night keeps a lower target so it really is the quieter mood.
    mix *= spec['target_rms'] / float(np.sqrt(np.mean(mix ** 2)))
    mix = np.tanh(mix * 1.3) / 1.3
    peak = float(np.max(np.abs(mix)))
    if peak > 0.92:
        mix *= 0.92 / peak
    peak = float(np.max(np.abs(mix)))
    rms = float(np.sqrt(np.mean(mix ** 2)))
    assert rms > 0.11, f"{spec['name']}: too quiet for the audio check, RMS {rms:.3f}"
    assert peak < 0.99, f"{spec['name']}: clipping at peak {peak:.3f}"

    # The site ships lossless FLAC: half the size of WAV, same samples, gapless loop.
    master = Path(f"assets/career-district-theme-{spec['name']}.wav")
    with wave.open(str(master), 'wb') as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(SR)
        wav.writeframes((mix * 32767).astype('<i2').tobytes())
    output = master.with_suffix('.flac')
    encoder = (['afconvert', '-f', 'flac', '-d', 'flac', str(master), str(output)] if shutil.which('afconvert')
               else ['ffmpeg', '-y', '-loglevel', 'error', '-i', str(master), '-c:a', 'flac', str(output)])
    subprocess.run(encoder, check=True)
    master.unlink()
    print(f'{output}: {n / SR:.1f}s stereo, {bpm} BPM, peak={peak:.3f}, '
          f'RMS={rms:.3f}, {output.stat().st_size / 1048576:.2f} MB')


for mood in (DAY, NIGHT):
    build(mood)
