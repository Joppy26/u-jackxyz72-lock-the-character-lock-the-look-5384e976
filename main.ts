import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula works because every shot re-anchors the same identity tokens, references, and seed, so the model regenerates Pip instead of drifting into a new character each time.
const entry = `LOCK THE LOOK—Pip
1 SHEET F/S/B turnaround,6 expr,4 poses,props,plain bg;hero frame. Always paste:[PIP 8,round face,copper bob,teal bow-L,freckles,green eyes,mustard coat,navy shorts,red boots,3-head chibi]. LoRA/adapter 15-20 crops,pip_lock if able;else hero+sheet refs char.85/style.6.
2 SHOT '[PIP]+[action/emotion]+[wardrobe/prop]+[bg]+[lens/move]+[light],2D storybook flat-color;NEG:hair/outfit change,extra limbs,duplicate,morph,text,watermark'
3 Seed base+shot#,16:9,24fps,4-6s;same wardrobe/prop-hand/bg;cut from prev last frame;hold eyeline/direction;vary action/camera only.
4 Voice clone/profile:bright child,same TTS+seed,140wpm;max12w/4s,.3s pauses;dialogue first,lip-sync,check plosives;voice-16LUFS,music-22 duck6dB,ambience-28;SFX=contact.
5 Deflicker/denoise,inpaint face/hands,interp pans24>48,upscale2x1080p last,grain.08;H264 1080p24 16Mb/s,AAC320k.
FIX drift:raise ref/LoRA,lower motion/CFG;flicker:lock seed;lip-slip:shorten/regen;swap:anchors+NEG/inpaint.`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
