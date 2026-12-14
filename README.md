# Lock the Character, Lock the Look

[![u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Joppy26/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Joppy26/u-jackxyz72-lock-the-character-lock-the-look-5384e976/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

One reusable AI video formula (978 characters) that keeps an original animated character recognizable across scenes, shots, expressions and poses, with a constant voice, clean sound and a polished finish.

## Entry

```
LOCK THE LOOK—Pip
1 SHEET F/S/B turnaround,6 expr,4 poses,props,plain bg;hero frame. Always paste:[PIP 8,round face,copper bob,teal bow-L,freckles,green eyes,mustard coat,navy shorts,red boots,3-head chibi]. LoRA/adapter 15-20 crops,pip_lock if able;else hero+sheet refs char.85/style.6.
2 SHOT '[PIP]+[action/emotion]+[wardrobe/prop]+[bg]+[lens/move]+[light],2D storybook flat-color;NEG:hair/outfit change,extra limbs,duplicate,morph,text,watermark'
3 Seed base+shot#,16:9,24fps,4-6s;same wardrobe/prop-hand/bg;cut from prev last frame;hold eyeline/direction;vary action/camera only.
4 Voice clone/profile:bright child,same TTS+seed,140wpm;max12w/4s,.3s pauses;dialogue first,lip-sync,check plosives;voice-16LUFS,music-22 duck6dB,ambience-28;SFX=contact.
5 Deflicker/denoise,inpaint face/hands,interp pans24>48,upscale2x1080p last,grain.08;H264 1080p24 16Mb/s,AAC320k.
FIX drift:raise ref/LoRA,lower motion/CFG;flicker:lock seed;lip-slip:shorten/regen;swap:anchors+NEG/inpaint.
```

## Run

```sh
node main.ts
```

Writes the entry to `$OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The entry is hardcoded, so every run is deterministic and byte-identical; verified by running twice and comparing SHA-256.
