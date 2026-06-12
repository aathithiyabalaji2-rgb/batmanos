import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Radar, GraduationCap, BookOpen, Briefcase, Timer, Music, Plus, Settings,
  Crosshair, CheckCircle2, Circle, UploadCloud, FileText, Mic, MicOff, Send,
  X, Menu, Trash2, Clock, Flame, Trophy, Zap, ChevronLeft, ChevronRight,
  Play, Pause, RotateCcw, Calendar, ExternalLink, Brain, Volume2, VolumeX,
  Layers, ChevronDown, Maximize2, Target, Loader2, Sparkles, Download, FileDown
} from "lucide-react";

import * as mammoth from "mammoth";

/* ============================ THEME / CSS ============================ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@400;500;600;700&family=Share+Tech+Mono&display=swap');
:root{
  --bg:#04060a; --ink:#d2e7f6; --muted:#5f768c;
  --neon:#19a7ff; --cyan:#43e7ff; --violet:#7b6bff;
  --gold:#ffd166; --danger:#ff4d6d; --ok:#37e0a0;
  --line:rgba(67,231,255,.16); --line2:rgba(67,231,255,.34);
  --panel:rgba(8,14,22,.55); --panel2:rgba(12,20,30,.72);
}
*{box-sizing:border-box}
.batx-root{position:relative;min-height:100vh;background:var(--bg);color:var(--ink);
  font-family:'Rajdhani',system-ui,sans-serif;overflow-x:hidden;font-size:15px;letter-spacing:.2px}
.batx-root ::selection{background:rgba(25,167,255,.35)}
.mono{font-family:'Share Tech Mono',monospace}
.disp{font-family:'Orbitron',sans-serif;letter-spacing:1px}
canvas.gotham{position:fixed;inset:0;width:100%;height:100%;z-index:-2;display:block}
.vignette{position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(120% 90% at 50% 0%,transparent 40%,rgba(0,0,0,.55) 100%),
  radial-gradient(80% 60% at 50% 50%,transparent 55%,rgba(0,0,0,.45) 100%)}
.scanlines{position:fixed;inset:0;z-index:60;pointer-events:none;opacity:.45;
  background:repeating-linear-gradient(0deg,rgba(0,0,0,0) 0 2px,rgba(0,0,0,.10) 2px 3px)}
/* topbar */
.topbar{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:14px;
  height:60px;padding:0 18px;background:linear-gradient(180deg,rgba(6,11,18,.92),rgba(6,11,18,.55));
  backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:10px}
.brand .ttl{font-weight:900;font-size:17px;color:#eaf6ff;text-shadow:0 0 18px rgba(25,167,255,.55)}
.brand .ttl b{color:var(--cyan)}
.brand .sub{font-size:10px;color:var(--muted);letter-spacing:3px;margin-top:-3px}
.spacer{flex:1}
.clock{display:flex;align-items:baseline;gap:8px;line-height:1}
.clock .t{font-size:24px;color:#eaf6ff;text-shadow:0 0 14px rgba(67,231,255,.5)}
.clock .ap{font-size:12px;color:var(--cyan);font-family:'Orbitron'}
.clock .d{font-size:11px;color:var(--muted);text-align:right;letter-spacing:1px}
.rankmini{display:flex;flex-direction:column;gap:4px;min-width:140px}
.rankmini .rk{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);letter-spacing:1px}
.rankmini .rk b{color:var(--gold)}
.bar{height:6px;border-radius:6px;background:rgba(255,255,255,.06);overflow:hidden;border:1px solid var(--line)}
.bar>i{display:block;height:100%;background:linear-gradient(90deg,var(--neon),var(--cyan));
  box-shadow:0 0 12px rgba(67,231,255,.8)}
.iconbtn{display:grid;place-items:center;width:38px;height:38px;border-radius:10px;cursor:pointer;
  background:var(--panel);border:1px solid var(--line);color:var(--ink);transition:.18s}
.iconbtn:hover{border-color:var(--line2);box-shadow:0 0 18px rgba(25,167,255,.25);color:#fff}
.menu-btn{display:none}
/* layout */
.layout{display:flex;min-height:calc(100vh - 60px)}
.sidebar{width:236px;flex:0 0 236px;padding:14px 10px;display:flex;flex-direction:column;gap:6px;
  background:linear-gradient(180deg,rgba(7,12,20,.7),rgba(7,12,20,.4));border-right:1px solid var(--line);
  position:sticky;top:60px;height:calc(100vh - 60px);transition:.25s}
.sidebar.collapsed{width:70px;flex-basis:70px}
.navitem{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:11px;cursor:pointer;
  color:var(--muted);position:relative;border:1px solid transparent;transition:.16s;white-space:nowrap;overflow:hidden}
.navitem:hover{color:#dff1ff;background:rgba(25,167,255,.06)}
.navitem.active{color:#eaf6ff;background:linear-gradient(90deg,rgba(25,167,255,.16),rgba(25,167,255,.02));
  border-color:var(--line2)}
.navitem.active::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:3px;
  background:linear-gradient(var(--cyan),var(--neon));box-shadow:0 0 12px var(--cyan)}
.navitem .lbl{font-weight:600;letter-spacing:.5px}
.sidebar.collapsed .lbl,.sidebar.collapsed .navsec{display:none}
.navsec{font-size:10px;color:#3a4a5a;letter-spacing:2px;padding:14px 12px 4px}
.collapse{margin-top:auto;display:flex;justify-content:center;padding:8px;color:var(--muted);cursor:pointer}
.collapse:hover{color:var(--cyan)}
.drawer-scrim{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:35;backdrop-filter:blur(2px)}
/* content */
.content{flex:1;min-width:0;padding:22px;max-width:1180px;margin:0 auto;width:100%}
.pagehead{display:flex;align-items:center;gap:12px;margin-bottom:18px}
.pagehead h1{font-family:'Orbitron';font-size:22px;color:#eaf6ff;margin:0;text-shadow:0 0 16px rgba(25,167,255,.4)}
.pagehead .ic{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;
  background:radial-gradient(circle at 30% 30%,rgba(25,167,255,.25),rgba(25,167,255,.04));border:1px solid var(--line2);color:var(--cyan)}
.pagehead p{margin:2px 0 0;color:var(--muted);font-size:13px}
/* grid + panel */
.grid{display:grid;gap:14px}
.auto{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.auto3{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.span2{grid-column:span 2}
@media(max-width:760px){.span2{grid-column:auto}}
.panel{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px;
  box-shadow:inset 0 0 30px rgba(25,167,255,.04),0 10px 36px rgba(0,0,0,.45);backdrop-filter:blur(8px)}
.panel::before,.panel::after{content:"";position:absolute;width:12px;height:12px;border-color:var(--line2);opacity:.8}
.panel::before{top:6px;left:6px;border-left:2px solid;border-top:2px solid;border-radius:3px 0 0 0}
.panel::after{bottom:6px;right:6px;border-right:2px solid;border-bottom:2px solid;border-radius:0 0 3px 0}
.phead{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.phead .pt{display:flex;align-items:center;gap:8px;font-family:'Orbitron';font-size:12px;letter-spacing:1.5px;color:var(--cyan)}
.phead .pt svg{color:var(--neon)}
.stat{display:flex;flex-direction:column;gap:2px}
.stat .v{font-family:'Orbitron';font-size:26px;color:#eaf6ff;text-shadow:0 0 14px rgba(67,231,255,.35)}
.stat .l{font-size:11px;color:var(--muted);letter-spacing:1px;text-transform:uppercase}
.statrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px}
/* controls */
.btn{display:inline-flex;align-items:center;gap:7px;padding:9px 14px;border-radius:10px;cursor:pointer;
  font-family:'Rajdhani';font-weight:600;font-size:14px;border:1px solid var(--line2);background:var(--panel2);
  color:var(--ink);transition:.16s;letter-spacing:.5px}
.btn:hover{box-shadow:0 0 16px rgba(25,167,255,.3);color:#fff}
.btn.primary{background:linear-gradient(90deg,rgba(25,167,255,.9),rgba(67,231,255,.9));color:#02131f;border-color:transparent;
  box-shadow:0 0 18px rgba(67,231,255,.4)}
.btn.primary:hover{box-shadow:0 0 26px rgba(67,231,255,.7)}
.btn.ghost{background:transparent}
.btn.danger{border-color:rgba(255,77,109,.5);color:#ff8aa0}
.btn.sm{padding:6px 10px;font-size:13px}
.btn:disabled{opacity:.5;cursor:not-allowed}
.input,.textarea,.select{width:100%;padding:10px 12px;border-radius:10px;background:rgba(2,8,14,.7);
  border:1px solid var(--line);color:var(--ink);font-family:'Rajdhani';font-size:14px;outline:none;transition:.15s}
.input:focus,.textarea:focus,.select:focus{border-color:var(--line2);box-shadow:0 0 0 3px rgba(25,167,255,.12)}
.textarea{resize:vertical;min-height:70px}
.row{display:flex;gap:8px;align-items:center}
.tag{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;font-size:11px;
  letter-spacing:.5px;border:1px solid var(--line);color:var(--cyan);background:rgba(25,167,255,.07)}
.tag.gold{color:var(--gold);border-color:rgba(255,209,102,.3);background:rgba(255,209,102,.08)}
.tag.danger{color:#ff8aa0;border-color:rgba(255,77,109,.3);background:rgba(255,77,109,.08)}
.progress{height:8px;border-radius:8px;background:rgba(255,255,255,.05);overflow:hidden;border:1px solid var(--line)}
.progress>i{display:block;height:100%;background:linear-gradient(90deg,var(--violet),var(--cyan));box-shadow:0 0 10px var(--cyan)}
.divider{height:1px;background:var(--line);margin:12px 0}
.empty{color:var(--muted);font-size:13px;text-align:center;padding:18px 6px}
.listitem{display:flex;align-items:center;gap:10px;padding:10px;border-radius:10px;border:1px solid var(--line);
  background:rgba(2,8,14,.4);margin-bottom:8px;transition:.15s}
.listitem:hover{border-color:var(--line2)}
.listitem .chk{cursor:pointer;color:var(--muted);flex:0 0 auto;display:grid;place-items:center}
.listitem.done{opacity:.55}
.listitem.done .txt{text-decoration:line-through}
.txt{flex:1;min-width:0}
.txt .t1{font-weight:600;color:#dff1ff}
.txt .t2{font-size:12px;color:var(--muted)}
.del{color:#5a6b7a;cursor:pointer;flex:0 0 auto}
.del:hover{color:var(--danger)}
.quote{display:flex;align-items:center;gap:12px;padding:14px 18px;border-radius:14px;
  background:linear-gradient(90deg,rgba(25,167,255,.1),rgba(123,107,255,.05));border:1px solid var(--line2);
  margin-bottom:18px;position:relative;overflow:hidden}
.quote .q{font-family:'Orbitron';font-weight:700;font-size:16px;color:#eaf6ff;letter-spacing:1px;
  text-shadow:0 0 18px rgba(67,231,255,.4)}
.quote .sweep{position:absolute;top:0;bottom:0;width:60px;background:linear-gradient(90deg,transparent,rgba(67,231,255,.18),transparent);
  animation:sweep 6s linear infinite}
@keyframes sweep{0%{left:-80px}100%{left:110%}}
/* semester pills */
.sempills{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.sempill{padding:8px 16px;border-radius:10px;cursor:pointer;border:1px solid var(--line);color:var(--muted);
  font-family:'Orbitron';font-size:13px;background:rgba(2,8,14,.5);transition:.15s}
.sempill:hover{color:var(--cyan)}
.sempill.active{color:#02131f;background:linear-gradient(90deg,var(--neon),var(--cyan));border-color:transparent;
  box-shadow:0 0 16px rgba(67,231,255,.4)}
.subjcard{cursor:pointer}
.subjcard:hover{border-color:var(--line2);box-shadow:0 0 20px rgba(25,167,255,.18),0 10px 36px rgba(0,0,0,.45);transform:translateY(-2px)}
.dropzone{border:2px dashed var(--line2);border-radius:14px;padding:26px;text-align:center;color:var(--muted);
  cursor:pointer;transition:.15s;background:rgba(25,167,255,.03)}
.dropzone:hover,.dropzone.over{border-color:var(--cyan);color:var(--cyan);background:rgba(25,167,255,.08)}
.aiblock{border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px;background:rgba(2,8,14,.45)}
.aiblock h4{margin:0 0 6px;font-family:'Orbitron';font-size:12px;letter-spacing:1px;color:var(--cyan)}
.aiblock ul{margin:6px 0 0;padding-left:18px}
.aiblock li{margin:3px 0;color:#cfe2f0}
/* orb */
.orb{position:fixed;right:22px;bottom:22px;z-index:50;width:64px;height:64px;border-radius:50%;cursor:pointer;
  display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#0e2438,#05101a);
  border:1px solid var(--line2);box-shadow:0 0 0 4px rgba(25,167,255,.07),0 0 30px rgba(25,167,255,.4);
  animation:orbpulse 3.5s ease-in-out infinite}
.orb:hover{box-shadow:0 0 0 6px rgba(25,167,255,.12),0 0 44px rgba(67,231,255,.7)}
.orb svg{filter:drop-shadow(0 0 6px rgba(67,231,255,.9))}
@keyframes orbpulse{0%,100%{box-shadow:0 0 0 4px rgba(25,167,255,.07),0 0 26px rgba(25,167,255,.35)}
  50%{box-shadow:0 0 0 7px rgba(25,167,255,.12),0 0 44px rgba(67,231,255,.6)}}
/* chat */
.chatwin{position:fixed;right:22px;bottom:96px;z-index:55;width:min(390px,calc(100vw - 28px));height:min(560px,70vh);
  display:flex;flex-direction:column;border-radius:18px;overflow:hidden;border:1px solid var(--line2);
  background:linear-gradient(180deg,rgba(7,13,21,.96),rgba(5,10,16,.98));backdrop-filter:blur(16px);
  box-shadow:0 0 50px rgba(0,0,0,.7),0 0 30px rgba(25,167,255,.2);animation:rise .25s ease}
@keyframes rise{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
.chathead{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--line)}
.chathead .nm{font-family:'Orbitron';font-size:13px;color:#eaf6ff;letter-spacing:1px}
.chathead .st{font-size:10px;color:var(--ok);letter-spacing:1px;display:flex;align-items:center;gap:5px}
.dotlive{width:7px;height:7px;border-radius:50%;background:var(--ok);box-shadow:0 0 8px var(--ok);animation:blink 1.6s infinite}
@keyframes blink{50%{opacity:.3}}
.chatmsgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
.msg{max-width:85%;padding:9px 12px;border-radius:12px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-break:break-word}
.msg.user{align-self:flex-end;background:linear-gradient(90deg,rgba(25,167,255,.85),rgba(67,231,255,.85));color:#02131f;font-weight:600}
.msg.bat{align-self:flex-start;background:rgba(20,32,46,.85);border:1px solid var(--line);color:#dff1ff}
.chatin{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line);align-items:flex-end}
.chatin .input{min-height:42px}
.typing{display:flex;gap:4px;padding:10px 12px}
.typing i{width:7px;height:7px;border-radius:50%;background:var(--cyan);animation:bounce 1.2s infinite}
.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}
@keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-5px);opacity:1}}
.suggest{display:flex;gap:6px;flex-wrap:wrap;padding:0 12px 10px}
.suggest button{font-size:11px;padding:5px 9px;border-radius:999px;border:1px solid var(--line);background:rgba(25,167,255,.06);
  color:var(--cyan);cursor:pointer;font-family:'Rajdhani'}
.suggest button:hover{border-color:var(--line2)}
/* boot */
.boot{position:fixed;inset:0;z-index:200;background:#02060b;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:18px;font-family:'Share Tech Mono';animation:bootfade .5s}
@keyframes bootfade{from{opacity:0}to{opacity:1}}
.boot.out{animation:bootout .6s forwards}
@keyframes bootout{to{opacity:0;visibility:hidden}}
.bootbat{animation:bootpulse 1.6s ease-in-out infinite}
@keyframes bootpulse{0%,100%{filter:drop-shadow(0 0 10px rgba(67,231,255,.5))}50%{filter:drop-shadow(0 0 30px rgba(67,231,255,1))}}
.boottitle{font-family:'Orbitron';font-weight:900;font-size:clamp(22px,5vw,40px);color:#eaf6ff;letter-spacing:4px;
  text-shadow:0 0 24px rgba(25,167,255,.6)}
.boottitle b{color:var(--cyan)}
.bootlines{width:min(440px,86vw);font-size:12px;color:#6fd0ff;min-height:150px}
.bootlines div{opacity:0;animation:lineIn .35s forwards}
.granted{font-family:'Orbitron';font-size:18px;color:var(--ok);text-shadow:0 0 18px rgba(55,224,160,.7);letter-spacing:3px}
.bootbar{width:min(440px,86vw);height:4px;border-radius:4px;background:rgba(255,255,255,.06);overflow:hidden}
.bootbar>i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--neon),var(--cyan));
  box-shadow:0 0 14px var(--cyan);animation:fill 3.4s ease forwards}
@keyframes fill{to{width:100%}}
@keyframes lineIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
.skip{position:absolute;top:18px;right:18px;font-family:'Rajdhani';color:var(--muted);cursor:pointer;font-size:13px}
.skip:hover{color:var(--cyan)}
/* modal */
.scrim{position:fixed;inset:0;z-index:120;background:rgba(2,5,10,.7);backdrop-filter:blur(6px);
  display:grid;place-items:center;padding:18px;animation:bootfade .2s}
.modal{width:min(460px,100%);max-height:88vh;overflow:auto;border-radius:18px;border:1px solid var(--line2);
  background:linear-gradient(180deg,rgba(9,15,24,.98),rgba(6,11,18,.98));padding:20px;
  box-shadow:0 0 50px rgba(0,0,0,.7),0 0 24px rgba(25,167,255,.2)}
.modal h3{font-family:'Orbitron';font-size:16px;margin:0 0 14px;color:#eaf6ff;display:flex;align-items:center;gap:8px}
.field{margin-bottom:12px}
.field label{display:block;font-size:11px;color:var(--muted);letter-spacing:1px;margin-bottom:5px;text-transform:uppercase}
/* focus */
.focuswrap{display:grid;place-items:center;gap:22px;padding:30px 0}
.ring{position:relative;width:min(300px,80vw);aspect-ratio:1}
.ring svg{transform:rotate(-90deg)}
.ring .time{position:absolute;inset:0;display:grid;place-items:center;flex-direction:column;text-align:center}
.ring .time .tt{font-family:'Orbitron';font-size:clamp(34px,9vw,58px);color:#eaf6ff;text-shadow:0 0 24px rgba(67,231,255,.5)}
.ring .time .ph{font-size:12px;color:var(--cyan);letter-spacing:3px}
.embed{width:100%;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:#000}
.embed iframe{display:block;width:100%;border:0}
.hint{font-size:12px;color:var(--muted)}
.flick{animation:flick 4s infinite}
@keyframes flick{0%,96%,100%{opacity:1}97%{opacity:.4}98%{opacity:.9}}
@media(max-width:860px){
  .menu-btn{display:grid}
  .sidebar{position:fixed;left:0;top:60px;z-index:36;transform:translateX(-100%);box-shadow:0 0 40px rgba(0,0,0,.6)}
  .sidebar.open{transform:translateX(0)}
  .sidebar.collapsed{width:236px;flex-basis:236px}
  .collapse{display:none}
  .clock .t{font-size:19px}.brand .sub{display:none}
  .content{padding:16px}
}
@media(prefers-reduced-motion:reduce){*{animation-duration:.001s!important;animation-iteration-count:1!important}}
::-webkit-scrollbar{width:9px;height:9px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(25,167,255,.25);border-radius:9px}
::-webkit-scrollbar-thumb:hover{background:rgba(25,167,255,.45)}
:focus-visible{outline:2px solid var(--cyan);outline-offset:2px}
`;

/* ============================ DATA / HELPERS ============================ */
const STORE = { CORE: "batx_core_v2", COLLEGE: "batx_college_v2" };
const QUOTES = [
  "NO EXCUSES. ONLY RESULTS.",
  "DISCIPLINE BEATS MOTIVATION.",
  "FOCUS. EXECUTE. REPEAT.",
  "BECOME THE VERSION THEY FEAR.",
  "THE NIGHT BELONGS TO THOSE WHO WORK.",
  "WINNERS WORK WHILE OTHERS SLEEP.",
  "TRAIN IN SILENCE. DOMINATE IN PUBLIC.",
];
const RANKS = [
  { name: "CADET", min: 0 }, { name: "ROBIN", min: 500 }, { name: "NIGHTWING", min: 1500 },
  { name: "RED HOOD", min: 3500 }, { name: "BATMAN", min: 7000 }, { name: "DARK KNIGHT", min: 12000 },
  { name: "LEGEND", min: 20000 },
];
const uid = () => Math.random().toString(36).slice(2, 9);
const today = () => new Date().toISOString().slice(0, 10);
function getRank(xp) {
  let cur = RANKS[0], next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].min) { cur = RANKS[i]; next = RANKS[i + 1] || null; }
  }
  const floor = cur.min, ceil = next ? next.min : cur.min + 8000;
  const pct = Math.min(100, Math.round(((xp - floor) / (ceil - floor)) * 100));
  return { cur, next, pct };
}
function fmtClock(d) {
  let h = d.getHours(); const m = d.getMinutes(); const s = d.getSeconds();
  const ap = h >= 12 ? "PM" : "AM"; h = h % 12; if (h === 0) h = 12;
  const p = (n) => String(n).padStart(2, "0");
  return { t: `${p(h)}:${p(m)}:${p(s)}`, ap };
}
const fmtDate = (d) => d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });

/* storage with in-memory fallback */
const mem = {};
const hasStore = typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";
async function sGet(k) {
  try { if (hasStore) { const r = await window.storage.get(k); return r ? JSON.parse(r.value) : null; } }
  catch (e) { /* missing key throws */ }
  return mem[k] ?? null;
}
async function sSet(k, v) {
  mem[k] = v;
  try { if (hasStore) await window.storage.set(k, JSON.stringify(v)); } catch (e) { console.error("save", e); }
}

/* ---- Claude API (runs in the user's browser) ---- */
async function batComplete({ system, messages }) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system, messages }),
  });
  if (!res.ok) throw new Error("BAT AI uplink failure (" + res.status + ")");
  const data = await res.json();
  return (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
}
function fileToB64(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(",")[1]);
    r.onerror = () => rej(new Error("read failed"));
    r.readAsDataURL(file);
  });
}
async function analyzePdf(file) {
  const b64 = await fileToB64(file);
  const instruction =
    'You are BAT AI, an exam-focused study analyst. Analyze this study PDF and reply with ONLY valid JSON (no markdown, no commentary). Keys: ' +
    '"summary" (one tight 3-4 sentence overview), "keyConcepts" (array of 4-7 short bullet strings), ' +
    '"topics" (array of 3-6 most exam-important topic strings), "questions" (array of 4-6 likely exam questions as strings). Be concise.';
  const text = await batComplete({
    messages: [{ role: "user", content: [
      { type: "document", source: { type: "base64", media_type: "application/pdf", data: b64 } },
      { type: "text", text: instruction },
    ] }],
  });
  const clean = text.replace(/```json/gi, "").replace(/```/g, "").trim();
  try { return JSON.parse(clean); }
  catch (e) { return { summary: text.slice(0, 900), keyConcepts: [], topics: [], questions: [] }; }
}

/* ---- file storage + download + multi-format analysis ---- */
const FILE_MAX = 15 * 1024 * 1024; // up to ~15MB originals are saved (chunked across keys)
const CHUNK = 4 * 1000 * 1000;     // ~4MB of base64 per key (stays under the 5MB/key storage limit)
const fileKey = (id) => "batx_file_" + id;
async function sDel(k) { try { if (hasStore) await window.storage.delete(k); } catch (e) { } delete mem[k]; }
async function sSetStrict(k, v) { if (hasStore) await window.storage.set(k, JSON.stringify(v)); mem[k] = v; }
async function writeFile(id, b64, type, name) {
  if (b64.length <= CHUNK) { await sSetStrict(fileKey(id), { data: b64, type, name, chunks: 1 }); return; }
  const n = Math.ceil(b64.length / CHUNK);
  for (let i = 0; i < n; i++) await sSetStrict(fileKey(id) + "__c" + i, { data: b64.slice(i * CHUNK, (i + 1) * CHUNK) });
  await sSetStrict(fileKey(id), { type, name, chunks: n });
}
async function readFile(id) {
  const head = await sGet(fileKey(id)); if (!head) return null;
  if (head.data != null) return { data: head.data, type: head.type, name: head.name };
  if (head.chunks) { let data = ""; for (let i = 0; i < head.chunks; i++) { const c = await sGet(fileKey(id) + "__c" + i); if (!c) return null; data += c.data; } return { data, type: head.type, name: head.name }; }
  return null;
}
async function deleteFile(id) {
  const head = await sGet(fileKey(id));
  if (head && head.chunks && head.data == null) for (let i = 0; i < head.chunks; i++) await sDel(fileKey(id) + "__c" + i);
  await sDel(fileKey(id));
}
function b64ToBlob(b64, type) {
  const bin = atob(b64); const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: type || "application/octet-stream" });
}
function triggerDownload(blob, name) {
  const url = URL.createObjectURL(blob); const a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const humanSize = (b) => b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(0) + " KB" : (b / 1048576).toFixed(1) + " MB";
const extOf = (n) => { const m = (n || "").split(".").pop(); return m && m.length <= 5 ? m.toUpperCase() : "FILE"; };
async function docxToText(file) { const ab = await file.arrayBuffer(); const r = await mammoth.extractRawText({ arrayBuffer: ab }); return r.value || ""; }
const AI_INSTRUCTION = 'You are BAT AI, an exam-focused study analyst. Reply with ONLY valid JSON (no markdown, no commentary). Keys: "summary" (one tight 3-4 sentence overview), "keyConcepts" (array of 4-7 short bullet strings), "topics" (array of 3-6 most exam-important topic strings), "questions" (array of 4-6 likely exam questions). Be concise.';
function parseAI(text) { const c = text.replace(/```json/gi, "").replace(/```/g, "").trim(); try { return JSON.parse(c); } catch (e) { return { summary: text.slice(0, 900), keyConcepts: [], topics: [], questions: [] }; } }
async function analyzeImageFile(file) {
  const b64 = await fileToB64(file);
  const text = await batComplete({ messages: [{ role: "user", content: [
    { type: "image", source: { type: "base64", media_type: file.type || "image/png", data: b64 } },
    { type: "text", text: AI_INSTRUCTION }] }] });
  return parseAI(text);
}
async function analyzeText(text) {
  const out = await batComplete({ messages: [{ role: "user", content: AI_INSTRUCTION + "\n\nDOCUMENT:\n" + text.slice(0, 60000) }] });
  return parseAI(out);
}
async function analyzeDocument(file) {
  const n = (file.name || "").toLowerCase(); const t = file.type || "";
  if (t === "application/pdf" || n.endsWith(".pdf")) return await analyzePdf(file);
  if (t.startsWith("image/")) return await analyzeImageFile(file);
  if (n.endsWith(".docx")) return await analyzeText(await docxToText(file));
  if (t.startsWith("text/") || /\.(txt|md|csv|json)$/.test(n)) return await analyzeText(await file.text());
  return null;
}

/* ============================ SVG BAT ============================ */
function BatGlyph({ size = 26, color = "#43e7ff" }) {
  return (
    <svg width={size} height={size * 0.5} viewBox="0 0 100 50" fill={color} aria-hidden="true">
      <path d="M50 6c-3 6-6 9-11 9 2 4 1 9-3 12-5-7-13-11-22-9 4 3 6 7 6 12-6-2-12 0-16 5 7-1 12 1 15 6 3 5 9 8 16 7-2 2-3 5-3 8 5-5 12-7 18-5 5-4 11-4 16 0 6-2 13 0 18 5 0-3-1-6-3-8 7 1 13-2 16-7 3-5 8-7 15-6-4-5-10-7-16-5 0-5 2-9 6-12-9-2-17 2-22 9-4-3-5-8-3-12-5 0-8-3-11-9z"/>
    </svg>
  );
}

/* ============================ GOTHAM CANVAS ============================ */
function GothamCanvas({ paused }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); let w, h, raf;
    let drops = [], bats = [], buildings = [], flash = 0, t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      w = cv.width = window.innerWidth * dpr; h = cv.height = window.innerHeight * dpr;
      cv.style.width = window.innerWidth + "px"; cv.style.height = window.innerHeight + "px";
      buildings = []; const n = Math.ceil(window.innerWidth / 46);
      let x = 0;
      for (let i = 0; i < n; i++) {
        const bw = (38 + Math.random() * 46) * dpr;
        const bh = (90 + Math.random() * 230) * dpr;
        buildings.push({ x: x, w: bw, h: bh, win: Math.random() });
        x += bw + 4 * dpr;
      }
      drops = []; const dn = Math.floor((window.innerWidth) / 6);
      for (let i = 0; i < dn; i++) drops.push(mkDrop());
      bats = [];
      for (let i = 0; i < 5; i++) bats.push(mkBat());
    }
    const mkDrop = () => ({ x: Math.random() * w, y: Math.random() * h, l: (10 + Math.random() * 18) * dpr, s: (6 + Math.random() * 7) * dpr });
    const mkBat = () => ({ x: Math.random() * w, y: (40 + Math.random() * 180) * dpr, s: (0.4 + Math.random() * 0.5) * dpr, vx: (0.4 + Math.random() * 0.7) * dpr, ph: Math.random() * 6 });
    function batShape(x, y, s, flap) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (0.55 + flap * 0.25));
      ctx.fillStyle = "rgba(2,6,12,.85)"; ctx.beginPath();
      ctx.moveTo(0, 0); ctx.quadraticCurveTo(-12, -8, -22, -2);
      ctx.quadraticCurveTo(-14, 0, -10, 6); ctx.quadraticCurveTo(-5, 2, 0, 4);
      ctx.quadraticCurveTo(5, 2, 10, 6); ctx.quadraticCurveTo(14, 0, 22, -2);
      ctx.quadraticCurveTo(12, -8, 0, 0); ctx.fill(); ctx.restore();
    }
    function draw() {
      t += 0.016;
      // sky
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#060b14"); g.addColorStop(0.5, "#04080f"); g.addColorStop(1, "#02050a");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      // bat signal glow
      const cx = w * 0.74, cy = h * 0.26, rad = 150 * dpr;
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      const pulse = 0.10 + Math.sin(t * 0.8) * 0.04;
      bg.addColorStop(0, `rgba(80,180,255,${pulse + 0.12})`); bg.addColorStop(.5, `rgba(40,120,210,${pulse * 0.4})`); bg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 7); ctx.fill();
      ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(t * 0.8) * 0.15; ctx.translate(cx, cy);
      ctx.scale(1.7 * dpr, 1.7 * dpr); ctx.fillStyle = "rgba(8,18,30,.9)";
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.quadraticCurveTo(-10, -4, -16, 2); ctx.quadraticCurveTo(-8, 1, -5, 6);
      ctx.quadraticCurveTo(-2, 2, 0, 5); ctx.quadraticCurveTo(2, 2, 5, 6); ctx.quadraticCurveTo(8, 1, 16, 2);
      ctx.quadraticCurveTo(10, -4, 0, -6); ctx.fill(); ctx.restore();
      // skyline
      for (const b of buildings) {
        const by = h - b.h;
        ctx.fillStyle = "#070d15"; ctx.fillRect(b.x, by, b.w, b.h);
        ctx.strokeStyle = "rgba(40,120,200,.10)"; ctx.lineWidth = dpr; ctx.strokeRect(b.x, by, b.w, b.h);
        // windows
        const cols = Math.max(2, Math.floor(b.w / (12 * dpr)));
        const rows = Math.floor(b.h / (16 * dpr));
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const lit = ((r * 7 + c * 3 + Math.floor(b.win * 9)) % 5 === 0);
          if (lit) {
            ctx.fillStyle = `rgba(70,200,255,${0.10 + (Math.sin(t + r + c) > 0.95 ? 0.25 : 0)})`;
            ctx.fillRect(b.x + 5 * dpr + c * (b.w - 8 * dpr) / cols, by + 8 * dpr + r * 14 * dpr, 4 * dpr, 6 * dpr);
          }
        }
      }
      // rain
      if (!paused) {
        ctx.strokeStyle = "rgba(120,190,255,.18)"; ctx.lineWidth = dpr;
        ctx.beginPath();
        for (const d of drops) {
          ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - dpr, d.y + d.l);
          d.y += d.s; d.x -= dpr * 0.4;
          if (d.y > h) { d.y = -20; d.x = Math.random() * w; }
        }
        ctx.stroke();
        // bats
        for (const b of bats) {
          const flap = (Math.sin(t * 6 + b.ph) + 1) / 2;
          batShape(b.x, b.y + Math.sin(t * 2 + b.ph) * 6 * dpr, b.s * 1.2, flap);
          b.x += b.vx; if (b.x > w + 30) { b.x = -30; b.y = (40 + Math.random() * 180) * dpr; }
        }
      }
      // lightning
      if (!paused && Math.random() < 0.002) flash = 1;
      if (flash > 0) {
        ctx.fillStyle = `rgba(120,180,255,${flash * 0.12})`; ctx.fillRect(0, 0, w, h);
        flash -= 0.04;
      }
      raf = requestAnimationFrame(draw);
    }
    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [paused]);
  return <canvas ref={ref} className="gotham" />;
}

/* ============================ BOOT ============================ */
function BootSequence({ name, onDone }) {
  const [out, setOut] = useState(false);
  const lines = [
    "Loading Neural Core...", "Loading Mission Database...", "Loading Bat Intelligence Network...",
    "Loading AI Systems...", "Loading Security Protocols...", "Loading Productivity Engine...",
    "Loading Knowledge Vault...",
  ];
  useEffect(() => {
    const t1 = setTimeout(() => setOut(true), 3400);
    const t2 = setTimeout(onDone, 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);
  return (
    <div className={"boot" + (out ? " out" : "")}>
      <div className="skip" onClick={onDone}>SKIP ›</div>
      <div className="bootbat"><BatGlyph size={70} /></div>
      <div className="boottitle">BAT <b>X</b> OS</div>
      <div className="mono" style={{ color: "#5f768c", letterSpacing: 3, fontSize: 11 }}>INITIALIZING DARK KNIGHT PROTOCOL</div>
      <div className="bootbar"><i /></div>
      <div className="bootlines">
        {lines.map((l, i) => (
          <div key={i} style={{ animationDelay: i * 0.4 + "s" }}>› {l} <span style={{ color: "var(--ok)" }}>OK</span></div>
        ))}
        <div style={{ animationDelay: "3s" }} className="granted">ACCESS GRANTED</div>
        <div style={{ animationDelay: "3.2s", color: "#eaf6ff", fontFamily: "Orbitron", letterSpacing: 2 }}>
          WELCOME BACK, {name.toUpperCase()}. MISSION STATUS: ACTIVE.
        </div>
      </div>
    </div>
  );
}

/* ============================ PANEL ============================ */
function Panel({ title, icon, action, children, className = "" }) {
  return (
    <div className={"panel " + className}>
      {(title || action) && (
        <div className="phead">
          <div className="pt">{icon}{title}</div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

/* ============================ HOME ============================ */
function HomeView({ core, setCore, clock, dateStr }) {
  const [topic, setTopic] = useState(""); const [topicTime, setTopicTime] = useState("");
  const [mTitle, setMTitle] = useState(""); const [mSub, setMSub] = useState(""); const [mXp, setMXp] = useState(150);
  const rank = getRank(core.profile.xp);
  const tItems = core.today.date === today() ? core.today.items : core.today.items; // keep plan
  const activeMissions = core.missions.filter((m) => !m.done);
  const deadlines = core.missions.filter((m) => m.deadline && !m.done)
    .sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 4);

  const addTopic = () => {
    if (!topic.trim()) return;
    setCore((c) => ({ ...c, today: { date: today(), items: [...c.today.items, { id: uid(), topic: topic.trim(), time: topicTime, done: false }] } }));
    setTopic(""); setTopicTime("");
  };
  const toggleTopic = (id) => setCore((c) => ({ ...c, today: { ...c.today, items: c.today.items.map((i) => i.id === id ? { ...i, done: !i.done } : i) } }));
  const delTopic = (id) => setCore((c) => ({ ...c, today: { ...c.today, items: c.today.items.filter((i) => i.id !== id) } }));

  const addMission = () => {
    if (!mTitle.trim()) return;
    setCore((c) => ({ ...c, missions: [{ id: uid(), code: Math.floor(100 + Math.random() * 899), title: mTitle.trim(), sub: mSub.trim(), xp: Number(mXp) || 100, deadline: "", done: false }, ...c.missions] }));
    setMTitle(""); setMSub(""); setMXp(150);
  };
  const completeMission = (m) => setCore((c) => {
    const done = !m.done;
    return {
      ...c, missions: c.missions.map((x) => x.id === m.id ? { ...x, done } : x),
      profile: { ...c.profile, xp: Math.max(0, c.profile.xp + (done ? m.xp : -m.xp)) },
      trackers: { ...c.trackers, streak: done ? bump(c.trackers) : c.trackers.streak, lastActive: done ? today() : c.trackers.lastActive },
    };
  });
  const delMission = (id) => setCore((c) => ({ ...c, missions: c.missions.filter((m) => m.id !== id) }));

  return (
    <>
      <div className="quote"><div className="sweep" /><BatGlyph size={30} color="var(--cyan)" />
        <div className="q">{QUOTES[core.qi % QUOTES.length]}</div></div>

      <div className="grid auto" style={{ marginBottom: 14 }}>
        <Panel className="span2" title="COMMAND CENTER" icon={<Radar size={15} />}
          action={<span className="tag">MISSION ACTIVE</span>}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div className="disp" style={{ fontSize: 13, color: "var(--muted)", letterSpacing: 2 }}>WELCOME BACK</div>
              <div className="disp" style={{ fontSize: 28, color: "#eaf6ff", textShadow: "0 0 18px rgba(67,231,255,.4)" }}>{core.profile.name.toUpperCase()}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="clock" style={{ justifyContent: "flex-end" }}>
                <span className="t mono">{clock.t}</span><span className="ap">{clock.ap}</span>
              </div>
              <div style={{ color: "var(--muted)", fontSize: 12 }}>{dateStr}</div>
            </div>
          </div>
          <div className="divider" />
          <div className="rk" style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--muted)", marginBottom: 6 }}>
            <span>RANK · <b style={{ color: "var(--gold)" }}>{rank.cur.name}</b></span>
            <span><Zap size={12} style={{ verticalAlign: -2 }} /> {core.profile.xp} XP {rank.next && `· ${rank.next.min - core.profile.xp} to ${rank.next.name}`}</span>
          </div>
          <div className="progress"><i style={{ width: rank.pct + "%" }} /></div>
        </Panel>

        <Panel title="STATUS GRID" icon={<Target size={15} />}>
          <div className="statrow">
            <div className="stat"><div className="v">{activeMissions.length}</div><div className="l">Active Missions</div></div>
            <div className="stat"><div className="v" style={{ color: "var(--gold)" }}>{core.trackers.streak}🔥</div><div className="l">Day Streak</div></div>
            <div className="stat"><div className="v">{core.trackers.cgpa ?? "—"}</div><div className="l">CGPA</div></div>
            <div className="stat"><div className="v">{core.trackers.attTotal ? Math.round((core.trackers.attDone / core.trackers.attTotal) * 100) + "%" : "—"}</div><div className="l">Attendance</div></div>
          </div>
        </Panel>
      </div>

      <div className="grid auto3">
        {/* daily tracker */}
        <Panel title="DAILY STUDY TRACKER" icon={<Calendar size={15} />} className="span2">
          <div className="row" style={{ marginBottom: 12 }}>
            <input className="input" placeholder="Topic to study today…" value={topic}
              onChange={(e) => setTopic(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTopic()} />
            <input className="input" style={{ width: 110 }} placeholder="Time" value={topicTime}
              onChange={(e) => setTopicTime(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTopic()} />
            <button className="btn primary" onClick={addTopic}><Plus size={16} /></button>
          </div>
          {tItems.length === 0 && <div className="empty">No topics planned. Add today's study targets above.</div>}
          {tItems.map((i) => (
            <div key={i.id} className={"listitem" + (i.done ? " done" : "")}>
              <span className="chk" onClick={() => toggleTopic(i.id)}>{i.done ? <CheckCircle2 size={20} color="var(--ok)" /> : <Circle size={20} />}</span>
              <div className="txt"><div className="t1">{i.topic}</div>{i.time && <div className="t2"><Clock size={11} style={{ verticalAlign: -1 }} /> {i.time}</div>}</div>
              <Trash2 size={16} className="del" onClick={() => delTopic(i.id)} />
            </div>
          ))}
        </Panel>

        {/* upcoming */}
        <Panel title="UPCOMING DEADLINES" icon={<Clock size={15} />}>
          {deadlines.length === 0 && <div className="empty">No deadlines set. Add a deadline to a mission.</div>}
          {deadlines.map((m) => (
            <div key={m.id} className="listitem">
              <div className="txt"><div className="t1">{m.title}</div><div className="t2">{m.deadline}</div></div>
              <span className="tag gold">+{m.xp}</span>
            </div>
          ))}
        </Panel>
      </div>

      {/* missions */}
      <Panel title="MISSION CONTROL" icon={<Crosshair size={15} />} className="" >
        <div className="row" style={{ marginBottom: 6, flexWrap: "wrap" }}>
          <input className="input" style={{ flex: 2, minWidth: 160 }} placeholder="Mission objective…" value={mTitle}
            onChange={(e) => setMTitle(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addMission()} />
          <input className="input" style={{ flex: 1, minWidth: 120 }} placeholder="Subject / tag" value={mSub} onChange={(e) => setMSub(e.target.value)} />
          <input className="input" style={{ width: 90 }} type="number" value={mXp} onChange={(e) => setMXp(e.target.value)} />
          <button className="btn primary" onClick={addMission}><Plus size={16} /> Deploy</button>
        </div>
        <div className="divider" />
        {core.missions.length === 0 && <div className="empty">No active missions. Deploy your first objective.</div>}
        {core.missions.map((m) => (
          <div key={m.id} className={"listitem" + (m.done ? " done" : "")}>
            <span className="chk" onClick={() => completeMission(m)}>{m.done ? <CheckCircle2 size={20} color="var(--ok)" /> : <Circle size={20} />}</span>
            <div className="txt">
              <div className="t1">MISSION #{m.code} · {m.title}</div>
              <div className="t2">{m.sub && m.sub + " · "}reward +{m.xp} XP</div>
            </div>
            <Trash2 size={16} className="del" onClick={() => delMission(m.id)} />
          </div>
        ))}
      </Panel>
    </>
  );
}
function bump(tr) {
  if (tr.lastActive === today()) return tr.streak;
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  return tr.lastActive === y ? tr.streak + 1 : 1;
}

/* ============================ COLLEGE ============================ */
function CollegeView({ college, setCollege }) {
  const [sem, setSem] = useState(college.activeSem || 1);
  const [open, setOpen] = useState(null); // subject id
  const [newSubj, setNewSubj] = useState("");
  const subjects = (college.semesters[sem] && college.semesters[sem].subjects) || [];

  const addSubject = () => {
    if (!newSubj.trim()) return;
    setCollege((c) => {
      const s = { ...c.semesters };
      const list = (s[sem] && s[sem].subjects) || [];
      s[sem] = { subjects: [...list, { id: uid(), name: newSubj.trim(), files: [], notes: "", progress: 0 }] };
      return { ...c, semesters: s, activeSem: sem };
    });
    setNewSubj("");
  };
  const delSubject = (id) => setCollege((c) => {
    const s = { ...c.semesters }; s[sem] = { subjects: (s[sem].subjects || []).filter((x) => x.id !== id) };
    return { ...c, semesters: s };
  });
  const updateSubject = (id, patch) => setCollege((c) => {
    const s = { ...c.semesters };
    s[sem] = { subjects: (s[sem].subjects || []).map((x) => x.id === id ? { ...x, ...patch } : x) };
    return { ...c, semesters: s };
  });

  const cur = subjects.find((x) => x.id === open);

  return (
    <>
      <div className="pagehead">
        <div className="ic"><GraduationCap size={22} /></div>
        <div><h1>COLLEGE COMMAND CENTER</h1><p>Semesters 1–6 · subjects · AI document vault</p></div>
      </div>

      {!cur && (
        <>
          <div className="sempills">
            {[1, 2, 3, 4, 5, 6].map((n) => {
              const cnt = ((college.semesters[n] && college.semesters[n].subjects) || []).length;
              return <div key={n} className={"sempill" + (sem === n ? " active" : "")} onClick={() => setSem(n)}>SEM {n}{cnt > 0 && ` · ${cnt}`}</div>;
            })}
          </div>
          <Panel title={`SEMESTER ${sem} SUBJECTS`} icon={<BookOpen size={15} />}>
            <div className="row" style={{ marginBottom: 12 }}>
              <input className="input" placeholder="Add a subject for this semester…" value={newSubj}
                onChange={(e) => setNewSubj(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addSubject()} />
              <button className="btn primary" onClick={addSubject}><Plus size={16} /> Add Subject</button>
            </div>
            <div className="grid auto">
              {subjects.length === 0 && <div className="empty">No subjects yet. Add your first subject for Semester {sem}.</div>}
              {subjects.map((s) => (
                <div key={s.id} className="panel subjcard" onClick={() => setOpen(s.id)} style={{ padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div className="disp" style={{ fontSize: 15, color: "#eaf6ff" }}>{s.name}</div>
                    <Trash2 size={15} className="del" onClick={(e) => { e.stopPropagation(); delSubject(s.id); }} />
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <span className="tag"><FileText size={11} /> {s.files.length} file{s.files.length !== 1 ? "s" : ""}</span>
                    {s.files.length > 0 && <span className="tag gold"><Sparkles size={11} /> AI analyzed</span>}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </>
      )}

      {cur && <SubjectDetail subject={cur} sem={sem} onBack={() => setOpen(null)}
        onUpdate={(patch) => updateSubject(cur.id, patch)} />}
    </>
  );
}

function SubjectDetail({ subject, sem, onBack, onUpdate }) {
  const [busy, setBusy] = useState(false);
  const [busyName, setBusyName] = useState("");
  const [err, setErr] = useState("");
  const [over, setOver] = useState(false);
  const fileRef = useRef(null);

  const handleFiles = async (files) => {
    const file = files[0]; if (!file) return;
    setErr(""); setBusy(true); setBusyName(file.name);
    try {
      const id = uid();
      let stored = false;
      if (file.size <= FILE_MAX) {
        const b64 = await fileToB64(file);
        await sSet(fileKey(id), { data: b64, type: file.type, name: file.name });
        stored = true;
      }
      let ai = null, noAI = false;
      try { ai = await analyzeDocument(file); if (!ai) noAI = true; }
      catch (e) { ai = { summary: "AI analysis failed — " + (e.message || "try again."), keyConcepts: [], topics: [], questions: [] }; }
      const entry = {
        id, name: file.name, type: file.type, size: file.size, stored, noAI,
        addedAt: new Date().toLocaleDateString(),
        ...(ai || { summary: "", keyConcepts: [], topics: [], questions: [] }),
      };
      onUpdate({ files: [entry, ...subject.files] });
    } catch (e) { setErr(e.message || "Upload failed."); }
    setBusy(false); setBusyName("");
  };
  const delFile = (f) => { if (f.stored) sDel(fileKey(f.id)); onUpdate({ files: subject.files.filter((x) => x.id !== f.id) }); };
  const downloadFile = async (f) => {
    if (!f.stored) { setErr("\u201C" + f.name + "\u201D was too large to store (keep files under ~3.5 MB). Re-upload to download it."); return; }
    try { const rec = await sGet(fileKey(f.id)); if (!rec) { setErr("Stored file data not found."); return; } triggerDownload(b64ToBlob(rec.data, rec.type), f.name); }
    catch (e) { setErr("Could not load the file."); }
  };
  const exportNotes = (f) => {
    let md = "# " + f.name + " \u2014 BAT AI Notes\n\n## Summary\n" + (f.summary || "-") + "\n";
    if (f.keyConcepts && f.keyConcepts.length) md += "\n## Key Concepts\n" + f.keyConcepts.map((x) => "- " + x).join("\n") + "\n";
    if (f.topics && f.topics.length) md += "\n## Important Topics\n" + f.topics.map((x) => "- " + x).join("\n") + "\n";
    if (f.questions && f.questions.length) md += "\n## Likely Exam Questions\n" + f.questions.map((x, i) => (i + 1) + ". " + x).join("\n") + "\n";
    triggerDownload(new Blob([md], { type: "text/markdown" }), f.name.replace(/\.[^.]+$/, "") + "-BAT-notes.md");
  };

  return (
    <>
      <div className="pagehead">
        <button className="iconbtn" onClick={onBack}><ChevronLeft size={18} /></button>
        <div className="ic"><BookOpen size={22} /></div>
        <div><h1>{subject.name}</h1><p>Semester {sem} · {subject.files.length} document{subject.files.length !== 1 ? "s" : ""}</p></div>
      </div>

      <Panel title="DOCUMENT VAULT · AI" icon={<Brain size={15} />} className="" >
        <div className={"dropzone" + (over ? " over" : "")}
          onClick={() => fileRef.current && fileRef.current.click()}
          onDragOver={(e) => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); handleFiles(e.dataTransfer.files); }}>
          {busy ? <div className="row" style={{ justifyContent: "center", color: "var(--cyan)" }}><Loader2 size={20} className="flick" /> BAT AI is processing {busyName ? "“" + busyName + "”" : "the document"}…</div>
            : <><UploadCloud size={26} /><div style={{ marginTop: 8 }}>Drop a document or click to upload</div>
              <div className="hint" style={{ marginTop: 4 }}>Stores the file for download · AI analyzes PDF, Word, text &amp; images</div></>}
          <input ref={fileRef} type="file" hidden onChange={(e) => handleFiles(e.target.files)} />
        </div>
        {err && <div className="tag danger" style={{ marginTop: 10 }}>{err}</div>}
        <div className="hint" style={{ marginTop: 8 }}>Files up to ~3.5 MB are stored so you can download them anytime — on phone or laptop. Bigger files still get an AI summary, but the original won't be saved. AI analysis covers PDF, Word (.docx), text and images.</div>
      </Panel>

      {subject.files.map((f) => (
        <Panel key={f.id} title={f.name} icon={<FileText size={15} />} className=""
          action={<div className="row" style={{ gap: 6 }}>
            <button className="btn ghost sm" onClick={() => downloadFile(f)} title="Download original"><Download size={15} /></button>
            {!f.noAI && <button className="btn ghost sm" onClick={() => exportNotes(f)} title="Export AI notes (.md)"><FileDown size={15} /></button>}
            <Trash2 size={16} className="del" onClick={() => delFile(f)} />
          </div>}>
          <div className="row" style={{ gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
            <span className="tag">{extOf(f.name)}</span>
            {f.size ? <span className="tag">{humanSize(f.size)}</span> : null}
            <span className={"tag " + (f.stored ? "" : "danger")}>{f.stored ? "Saved · downloadable" : "Not stored (too large)"}</span>
            {f.addedAt && <span className="tag" style={{ color: "var(--muted)" }}>{f.addedAt}</span>}
          </div>
          {f.noAI ? <div className="hint">AI analysis isn't available for this file type — it's stored for download only.</div>
            : <>
              {f.summary && <div className="aiblock"><h4>QUICK SUMMARY</h4><div style={{ color: "#cfe2f0" }}>{f.summary}</div></div>}
              {f.keyConcepts?.length > 0 && <div className="aiblock"><h4>KEY CONCEPTS</h4><ul>{f.keyConcepts.map((k, i) => <li key={i}>{k}</li>)}</ul></div>}
              {f.topics?.length > 0 && <div className="aiblock"><h4>IMPORTANT TOPICS</h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{f.topics.map((tp, i) => <span key={i} className="tag">{tp}</span>)}</div></div>}
              {f.questions?.length > 0 && <div className="aiblock"><h4>LIKELY EXAM QUESTIONS</h4><ul>{f.questions.map((q, i) => <li key={i}>{q}</li>)}</ul></div>}
            </>}
        </Panel>
      ))}

      <Panel title="SUBJECT NOTES" icon={<FileText size={15} />}>
        <textarea className="textarea" style={{ minHeight: 120 }} placeholder="Your revision notes for this subject…"
          value={subject.notes} onChange={(e) => onUpdate({ notes: e.target.value })} />
      </Panel>
    </>
  );
}

/* ============================ GENERIC CATEGORY ============================ */
const ICONMAP = { BookOpen, Briefcase, Layers, GraduationCap, Brain, Target };
function CategoryView({ cat, data, setData }) {
  const [task, setTask] = useState(""); const [link, setLink] = useState(""); const [linkLbl, setLinkLbl] = useState("");
  const d = data || { tasks: [], notes: "", links: [] };
  const Icon = ICONMAP[cat.icon] || Layers;
  const up = (patch) => setData({ ...d, ...patch });
  const addTask = () => { if (!task.trim()) return; up({ tasks: [...d.tasks, { id: uid(), text: task.trim(), done: false }] }); setTask(""); };
  const addLink = () => { if (!link.trim()) return; up({ links: [...d.links, { id: uid(), label: linkLbl.trim() || link.trim(), url: link.trim() }] }); setLink(""); setLinkLbl(""); };

  return (
    <>
      <div className="pagehead"><div className="ic"><Icon size={22} /></div>
        <div><h1>{cat.name.toUpperCase()}</h1><p>Tasks · notes · resources</p></div></div>

      <div className="grid auto3">
        <Panel title="TASKS" icon={<Crosshair size={15} />} className="span2">
          <div className="row" style={{ marginBottom: 12 }}>
            <input className="input" placeholder={`Add a ${cat.name.toLowerCase()} task…`} value={task}
              onChange={(e) => setTask(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTask()} />
            <button className="btn primary" onClick={addTask}><Plus size={16} /></button>
          </div>
          {d.tasks.length === 0 && <div className="empty">No tasks yet.</div>}
          {d.tasks.map((t) => (
            <div key={t.id} className={"listitem" + (t.done ? " done" : "")}>
              <span className="chk" onClick={() => up({ tasks: d.tasks.map((x) => x.id === t.id ? { ...x, done: !x.done } : x) })}>
                {t.done ? <CheckCircle2 size={20} color="var(--ok)" /> : <Circle size={20} />}</span>
              <div className="txt"><div className="t1">{t.text}</div></div>
              <Trash2 size={16} className="del" onClick={() => up({ tasks: d.tasks.filter((x) => x.id !== t.id) })} />
            </div>
          ))}
        </Panel>

        <Panel title="RESOURCES" icon={<ExternalLink size={15} />}>
          <input className="input" style={{ marginBottom: 8 }} placeholder="Label" value={linkLbl} onChange={(e) => setLinkLbl(e.target.value)} />
          <div className="row" style={{ marginBottom: 12 }}>
            <input className="input" placeholder="https://…" value={link} onChange={(e) => setLink(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addLink()} />
            <button className="btn primary" onClick={addLink}><Plus size={16} /></button>
          </div>
          {d.links.length === 0 && <div className="empty">No links saved.</div>}
          {d.links.map((l) => (
            <div key={l.id} className="listitem">
              <ExternalLink size={15} color="var(--cyan)" />
              <a className="txt" href={l.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div className="t1" style={{ color: "var(--cyan)" }}>{l.label}</div><div className="t2">{l.url}</div></a>
              <Trash2 size={16} className="del" onClick={() => up({ links: d.links.filter((x) => x.id !== l.id) })} />
            </div>
          ))}
        </Panel>
      </div>

      <Panel title="NOTES" icon={<FileText size={15} />}>
        <textarea className="textarea" style={{ minHeight: 140 }} placeholder="Notes…" value={d.notes} onChange={(e) => up({ notes: e.target.value })} />
      </Panel>
    </>
  );
}

/* ============================ FOCUS CHAMBER ============================ */
function FocusView({ core, setCore, media }) {
  const [work, setWork] = useState(25); const [brk, setBrk] = useState(5);
  const [phase, setPhase] = useState("work");
  const [left, setLeft] = useState(25 * 60);
  const [run, setRun] = useState(false);
  const wrapRef = useRef(null);
  const total = (phase === "work" ? work : brk) * 60;

  useEffect(() => { if (!run) setLeft((phase === "work" ? work : brk) * 60); }, [work, brk, phase, run]);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setLeft((l) => {
      if (l <= 1) {
        if (phase === "work") {
          setCore((c) => ({ ...c, focus: { date: today(), sessions: (c.focus.date === today() ? c.focus.sessions : 0) + 1, minutes: (c.focus.date === today() ? c.focus.minutes : 0) + work }, profile: { ...c.profile, xp: c.profile.xp + 100 } }));
          setPhase("break"); return brk * 60;
        } else { setPhase("work"); return work * 60; }
      }
      return l - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [run, phase, work, brk, setCore]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const pct = 1 - left / total;
  const R = 130, C = 2 * Math.PI * R;

  const goFull = () => { const el = wrapRef.current; if (el && el.requestFullscreen) el.requestFullscreen().catch(() => { }); };

  return (
    <div ref={wrapRef} style={{ background: "rgba(2,5,10,.4)", borderRadius: 18, padding: 20 }}>
      <div className="pagehead"><div className="ic flick"><Timer size={22} /></div>
        <div><h1>FOCUS CHAMBER</h1><p>Deep work · Batcave protocol · {core.focus.date === today() ? core.focus.sessions : 0} sessions today</p></div>
        <div className="spacer" /><button className="btn ghost" onClick={goFull}><Maximize2 size={16} /> Fullscreen</button>
      </div>

      <div className="focuswrap">
        <div className="tag" style={{ fontSize: 13 }}>{phase === "work" ? "DEEP WORK" : "RECOVERY BREAK"}</div>
        <div className="ring">
          <svg viewBox="0 0 300 300" width="100%" height="100%">
            <circle cx="150" cy="150" r={R} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="10" />
            <circle cx="150" cy="150" r={R} fill="none" stroke={phase === "work" ? "var(--cyan)" : "var(--violet)"} strokeWidth="10"
              strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)}
              style={{ filter: "drop-shadow(0 0 8px var(--cyan))", transition: "stroke-dashoffset 1s linear" }} />
          </svg>
          <div className="time"><div><div className="tt mono">{mm}:{ss}</div><div className="ph">{phase === "work" ? "FOCUS" : "BREAK"}</div></div></div>
        </div>
        <div className="row">
          <button className="btn primary" onClick={() => setRun((r) => !r)}>{run ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Start</>}</button>
          <button className="btn ghost" onClick={() => { setRun(false); setPhase("work"); setLeft(work * 60); }}><RotateCcw size={16} /> Reset</button>
        </div>
        <div className="row" style={{ gap: 16 }}>
          <div><div className="hint">Work (min)</div><input className="input" style={{ width: 80 }} type="number" value={work} onChange={(e) => setWork(Math.max(1, +e.target.value))} disabled={run} /></div>
          <div><div className="hint">Break (min)</div><input className="input" style={{ width: 80 }} type="number" value={brk} onChange={(e) => setBrk(Math.max(1, +e.target.value))} disabled={run} /></div>
        </div>
        {media.youtube && <div className="embed" style={{ width: "min(560px,100%)", marginTop: 10 }}>
          <iframe height="200" src={ytEmbed(media.youtube)} allow="autoplay; encrypted-media" title="focus" /></div>}
      </div>
    </div>
  );
}

/* ============================ MEDIA ============================ */
function spEmbed(url) {
  const m = url.match(/open\.spotify\.com\/(playlist|track|album|episode|show)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}` : "";
}
function ytEmbed(url) {
  let id = "";
  let pl = url.match(/[?&]list=([A-Za-z0-9_-]+)/);
  if (pl) return `https://www.youtube.com/embed/videoseries?list=${pl[1]}`;
  let m = url.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
  if (m) id = m[1];
  return id ? `https://www.youtube.com/embed/${id}` : "";
}
function MediaView({ media, setMedia }) {
  const [sp, setSp] = useState(media.spotify || ""); const [yt, setYt] = useState(media.youtube || "");
  return (
    <>
      <div className="pagehead"><div className="ic"><Music size={22} /></div>
        <div><h1>SOUND & VIDEO ZONE</h1><p>Spotify & YouTube — paste a link to embed your focus media</p></div></div>
      <div className="hint" style={{ marginBottom: 14 }}>Real account login isn't available inside the app, so these are public embeds. Paste any Spotify playlist/track link and a YouTube video or playlist link.</div>

      <div className="grid auto3">
        <Panel title="SPOTIFY" icon={<Music size={15} />} className="span2">
          <div className="row" style={{ marginBottom: 12 }}>
            <input className="input" placeholder="https://open.spotify.com/playlist/…" value={sp} onChange={(e) => setSp(e.target.value)} />
            <button className="btn primary" onClick={() => setMedia({ ...media, spotify: sp })}>Load</button>
          </div>
          {spEmbed(media.spotify) ? <div className="embed"><iframe height="352" src={spEmbed(media.spotify)} allow="encrypted-media" title="spotify" /></div>
            : <div className="empty">Paste a Spotify link and hit Load.</div>}
        </Panel>
        <Panel title="YOUTUBE" icon={<Play size={15} />}>
          <div className="row" style={{ marginBottom: 12 }}>
            <input className="input" placeholder="YouTube link…" value={yt} onChange={(e) => setYt(e.target.value)} />
            <button className="btn primary" onClick={() => setMedia({ ...media, youtube: yt })}>Load</button>
          </div>
          {ytEmbed(media.youtube) ? <div className="embed"><iframe height="220" src={ytEmbed(media.youtube)} allow="encrypted-media" title="yt" /></div>
            : <div className="empty">Paste a YouTube link and hit Load.</div>}
        </Panel>
      </div>
    </>
  );
}

/* ============================ BAT AI ============================ */
function buildContext(core, college) {
  const active = core.missions.filter((m) => !m.done).map((m) => `${m.title}${m.sub ? " (" + m.sub + ")" : ""}`).slice(0, 8);
  const plan = core.today.items.filter((i) => !i.done).map((i) => i.topic + (i.time ? " @" + i.time : "")).slice(0, 8);
  const subj = Object.entries(college.semesters).flatMap(([s, v]) => (v.subjects || []).map((x) => `S${s}:${x.name}`)).slice(0, 12);
  const r = getRank(core.profile.xp);
  return `User: ${core.profile.name}. Rank: ${r.cur.name}, XP ${core.profile.xp}, streak ${core.trackers.streak}.
Today's plan (pending): ${plan.join(", ") || "none set"}.
Active missions: ${active.join("; ") || "none"}.
College subjects: ${subj.join(", ") || "none added"}.
CGPA: ${core.trackers.cgpa ?? "unknown"}.`;
}
function BatAI({ open, setOpen, core, college, speakOn }) {
  const [msgs, setMsgs] = useState([{ role: "bat", text: `Systems online, ${core.profile.name}. I'm BAT — your command AI. Ask me to plan your day, build a study timetable, motivate you, or break down a topic.` }]);
  const [input, setInput] = useState(""); const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const endRef = useRef(null); const recRef = useRef(null);
  useEffect(() => { endRef.current && endRef.current.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);

  const send = async (text) => {
    const q = (text ?? input).trim(); if (!q || busy) return;
    setInput(""); const next = [...msgs, { role: "user", text: q }]; setMsgs(next); setBusy(true);
    try {
      const sys = `You are BAT, the AI core of BAT X OS — a Batman-inspired study & productivity command center. Speak with calm, sharp, disciplined Dark-Knight energy. Be concise, practical and motivating. Help with study planning, timetables, exam prep, productivity, cyber-security learning, and focus. Use the user's real data below.\n\n${buildContext(core, college)}`;
      const history = next.filter((m) => m.role !== "sys").map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.text }));
      const reply = await batComplete({ system: sys, messages: history });
      setMsgs((m) => [...m, { role: "bat", text: reply }]);
      if (speakOn && window.speechSynthesis) { const u = new SpeechSynthesisUtterance(reply.replace(/[#*`]/g, "")); u.rate = 1; u.pitch = .9; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); }
    } catch (e) { setMsgs((m) => [...m, { role: "bat", text: "Uplink interrupted — " + (e.message || "try again.") }]); }
    setBusy(false);
  };

  const toggleMic = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setMsgs((m) => [...m, { role: "bat", text: "Voice input isn't supported in this browser." }]); return; }
    if (listening) { recRef.current && recRef.current.stop(); setListening(false); return; }
    const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false;
    rec.onresult = (e) => { const txt = e.results[0][0].transcript; setListening(false); send(txt); };
    rec.onerror = () => setListening(false); rec.onend = () => setListening(false);
    recRef.current = rec; rec.start(); setListening(true);
  };

  const suggestions = ["What should I study today?", "Build me a study timetable", "Motivate me", "Predict my CGPA risk"];

  return (
    <>
      <div className="orb" onClick={() => setOpen((o) => !o)} title="BAT AI" role="button" aria-label="Open BAT AI">
        <BatGlyph size={34} />
      </div>
      {open && (
        <div className="chatwin">
          <div className="chathead">
            <BatGlyph size={24} />
            <div style={{ flex: 1 }}><div className="nm">BAT AI</div><div className="st"><span className="dotlive" /> NEURAL CORE ONLINE</div></div>
            <X size={18} className="del" style={{ color: "var(--muted)" }} onClick={() => setOpen(false)} />
          </div>
          <div className="chatmsgs">
            {msgs.map((m, i) => <div key={i} className={"msg " + (m.role === "user" ? "user" : "bat")}>{m.text}</div>)}
            {busy && <div className="msg bat typing"><i /><i /><i /></div>}
            <div ref={endRef} />
          </div>
          {msgs.length <= 1 && <div className="suggest">{suggestions.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>}
          <div className="chatin">
            <textarea className="input textarea" style={{ minHeight: 42, maxHeight: 100 }} rows={1} placeholder="Command BAT…" value={input}
              onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} />
            <button className="iconbtn" onClick={toggleMic} style={{ borderColor: listening ? "var(--danger)" : undefined }}>
              {listening ? <MicOff size={18} color="var(--danger)" /> : <Mic size={18} />}</button>
            <button className="iconbtn" onClick={() => send()} disabled={busy}><Send size={18} color="var(--cyan)" /></button>
          </div>
        </div>
      )}
    </>
  );
}

/* ============================ SETTINGS ============================ */
function SettingsModal({ core, setCore, reduce, setReduce, speakOn, setSpeakOn, onClose, onAddCat }) {
  const [name, setName] = useState(core.profile.name);
  const [cgpa, setCgpa] = useState(core.trackers.cgpa ?? "");
  const [attDone, setAttDone] = useState(core.trackers.attDone || "");
  const [attTotal, setAttTotal] = useState(core.trackers.attTotal || "");
  const [catName, setCatName] = useState("");
  const save = () => {
    setCore((c) => ({ ...c, profile: { ...c.profile, name: name.trim() || c.profile.name },
      trackers: { ...c.trackers, cgpa: cgpa === "" ? null : Number(cgpa), attDone: Number(attDone) || 0, attTotal: Number(attTotal) || 0 } }));
    onClose();
  };
  return (
    <div className="scrim" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3><Settings size={18} /> SYSTEM CONFIG</h3>
        <div className="field"><label>Operator name</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="row">
          <div className="field" style={{ flex: 1 }}><label>CGPA</label><input className="input" type="number" step="0.01" value={cgpa} onChange={(e) => setCgpa(e.target.value)} /></div>
          <div className="field" style={{ flex: 1 }}><label>Classes attended</label><input className="input" type="number" value={attDone} onChange={(e) => setAttDone(e.target.value)} /></div>
          <div className="field" style={{ flex: 1 }}><label>Total classes</label><input className="input" type="number" value={attTotal} onChange={(e) => setAttTotal(e.target.value)} /></div>
        </div>
        <div className="divider" />
        <div className="field"><label>Add custom category to sidebar</label>
          <div className="row"><input className="input" placeholder="e.g. Cyber Security, Projects…" value={catName} onChange={(e) => setCatName(e.target.value)} />
            <button className="btn primary" onClick={() => { if (catName.trim()) { onAddCat(catName.trim()); setCatName(""); } }}><Plus size={16} /></button></div>
        </div>
        <div className="divider" />
        <label className="row" style={{ justifyContent: "space-between", cursor: "pointer", marginBottom: 10 }}>
          <span>Performance mode (pause rain/bats)</span>
          <input type="checkbox" checked={reduce} onChange={(e) => setReduce(e.target.checked)} /></label>
        <label className="row" style={{ justifyContent: "space-between", cursor: "pointer" }}>
          <span>BAT AI voice replies</span>
          <input type="checkbox" checked={speakOn} onChange={(e) => setSpeakOn(e.target.checked)} /></label>
        <div className="divider" />
        <div className="row" style={{ justifyContent: "flex-end" }}>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={save}>Save Config</button>
        </div>
      </div>
    </div>
  );
}

/* ============================ DEFAULT STATE ============================ */
const DEFAULT_CORE = {
  profile: { name: "Aathithiya", xp: 0 },
  missions: [],
  today: { date: today(), items: [] },
  categories: [
    { id: "course", name: "Course", icon: "BookOpen", builtin: true },
    { id: "works", name: "Works", icon: "Briefcase", builtin: true },
  ],
  categoryData: {},
  trackers: { cgpa: null, attDone: 0, attTotal: 0, streak: 0, lastActive: null },
  focus: { date: today(), sessions: 0, minutes: 0 },
  media: { spotify: "", youtube: "" },
  qi: Math.floor(Math.random() * QUOTES.length),
};
const DEFAULT_COLLEGE = { activeSem: 1, semesters: {} };

/* ============================ APP ============================ */
export default function App() {
  const [booting, setBooting] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [core, setCoreState] = useState(DEFAULT_CORE);
  const [college, setCollegeState] = useState(DEFAULT_COLLEGE);
  const [view, setView] = useState("home");
  const [navOpen, setNavOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [speakOn, setSpeakOn] = useState(false);
  const [now, setNow] = useState(new Date());
  const isMobile = useIsMobile();
  const saveT = useRef({});

  // load
  useEffect(() => {
    (async () => {
      const c = await sGet(STORE.CORE); const col = await sGet(STORE.COLLEGE);
      if (c) setCoreState({ ...DEFAULT_CORE, ...c, qi: Math.floor(Math.random() * QUOTES.length) });
      if (col) setCollegeState({ ...DEFAULT_COLLEGE, ...col });
      setLoaded(true);
    })();
  }, []);
  // clock
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  // rotate quotes
  useEffect(() => { const id = setInterval(() => setCoreState((c) => ({ ...c, qi: (c.qi + 1) % QUOTES.length })), 7000); return () => clearInterval(id); }, []);

  const setCore = useCallback((updater) => {
    setCoreState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      clearTimeout(saveT.current.core); saveT.current.core = setTimeout(() => sSet(STORE.CORE, next), 600);
      return next;
    });
  }, []);
  const setCollege = useCallback((updater) => {
    setCollegeState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      clearTimeout(saveT.current.col); saveT.current.col = setTimeout(() => sSet(STORE.COLLEGE, next), 600);
      return next;
    });
  }, []);

  const clock = fmtClock(now); const dateStr = fmtDate(now);
  const rank = getRank(core.profile.xp);

  const nav = (id) => { setView(id); setNavOpen(false); };
  const addCat = (name) => {
    const id = "cat_" + uid();
    setCore((c) => ({ ...c, categories: [...c.categories, { id, name, icon: "Layers", builtin: false }] }));
    setView(id);
  };
  const delCat = (id) => setCore((c) => ({ ...c, categories: c.categories.filter((x) => x.id !== id) }));

  const NAVITEMS = [
    { id: "home", label: "Command", icon: <Radar size={19} /> },
    { id: "college", label: "College", icon: <GraduationCap size={19} /> },
  ];

  const activeCat = core.categories.find((c) => c.id === view);

  if (!loaded) {
    return <div className="batx-root"><style>{CSS}</style><div style={{ display: "grid", placeItems: "center", height: "100vh", color: "var(--cyan)" }}><Loader2 className="flick" /></div></div>;
  }

  return (
    <div className="batx-root">
      <style>{CSS}</style>
      <GothamCanvas paused={reduce} />
      <div className="vignette" />
      <div className="scanlines" />
      {booting && <BootSequence name={core.profile.name} onDone={() => setBooting(false)} />}

      {/* top bar */}
      <div className="topbar">
        <button className="iconbtn menu-btn" onClick={() => setNavOpen((o) => !o)}><Menu size={18} /></button>
        <div className="brand"><BatGlyph size={28} />
          <div><div className="ttl">BAT <b>X</b> OS</div><div className="sub">DARK KNIGHT</div></div></div>
        <div className="spacer" />
        <div className="rankmini" style={{ display: window.innerWidth < 520 ? "none" : "flex" }}>
          <div className="rk"><span>{rank.cur.name}</span><b>{core.profile.xp} XP</b></div>
          <div className="bar"><i style={{ width: rank.pct + "%" }} /></div>
        </div>
        <div className="clock">
          <div style={{ textAlign: "right" }}><span className="t mono">{clock.t}</span> <span className="ap">{clock.ap}</span>
            <div className="d">{dateStr}</div></div>
        </div>
        <button className="iconbtn" onClick={() => setSettings(true)}><Settings size={18} /></button>
      </div>

      <div className="layout">
        {/* sidebar */}
        <aside className={"sidebar" + (collapsed ? " collapsed" : "") + (navOpen ? " open" : "")}>
          {NAVITEMS.map((it) => (
            <div key={it.id} className={"navitem" + (view === it.id ? " active" : "")} onClick={() => nav(it.id)}>
              {it.icon}<span className="lbl">{it.label}</span></div>
          ))}
          <div className="navsec">CATEGORIES</div>
          {core.categories.map((c) => {
            const Ic = ICONMAP[c.icon] || Layers;
            return (
              <div key={c.id} className={"navitem" + (view === c.id ? " active" : "")} onClick={() => nav(c.id)}>
                <Ic size={19} /><span className="lbl">{c.name}</span>
                {!c.builtin && <Trash2 size={14} className="del" style={{ marginLeft: "auto" }} onClick={(e) => { e.stopPropagation(); delCat(c.id); if (view === c.id) setView("home"); }} />}
              </div>
            );
          })}
          <div className="navitem" onClick={() => setSettings(true)}><Plus size={19} /><span className="lbl">Add Category</span></div>
          <div className="navsec">SYSTEMS</div>
          <div className={"navitem" + (view === "focus" ? " active" : "")} onClick={() => nav("focus")}><Timer size={19} /><span className="lbl">Focus Chamber</span></div>
          <div className={"navitem" + (view === "media" ? " active" : "")} onClick={() => nav("media")}><Music size={19} /><span className="lbl">Sound & Video</span></div>
          <div className={"navitem" + (aiOpen ? " active" : "")} onClick={() => { setAiOpen(true); setNavOpen(false); }}><Brain size={19} /><span className="lbl">BAT AI</span></div>
          <div className="collapse" onClick={() => setCollapsed((c) => !c)}>{collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}</div>
        </aside>
        {navOpen && isMobile && <div className="drawer-scrim" onClick={() => setNavOpen(false)} />}

        <main className="content">
          {view === "home" && <HomeView core={core} setCore={setCore} clock={clock} dateStr={dateStr} />}
          {view === "college" && <CollegeView college={college} setCollege={setCollege} />}
          {view === "focus" && <FocusView core={core} setCore={setCore} media={core.media} />}
          {view === "media" && <MediaView media={core.media} setMedia={(m) => setCore((c) => ({ ...c, media: m }))} />}
          {activeCat && <CategoryView cat={activeCat} data={core.categoryData[activeCat.id]}
            setData={(d) => setCore((c) => ({ ...c, categoryData: { ...c.categoryData, [activeCat.id]: d } }))} />}
        </main>
      </div>

      <BatAI open={aiOpen} setOpen={setAiOpen} core={core} college={college} speakOn={speakOn} />

      {settings && <SettingsModal core={core} setCore={setCore} reduce={reduce} setReduce={setReduce}
        speakOn={speakOn} setSpeakOn={setSpeakOn} onClose={() => setSettings(false)} onAddCat={addCat} />}
    </div>
  );
}

function useIsMobile() {
  const [m, setM] = useState(typeof window !== "undefined" ? window.innerWidth <= 860 : false);
  useEffect(() => { const h = () => setM(window.innerWidth <= 860); window.addEventListener("resize", h); return () => window.removeEventListener("resize", h); }, []);
  return m;
}
