<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Always G</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Noto+Sans+Thai:wght@400;600;700&family=Prompt:wght@600;800&display=swap">
<style>
:root {
  --bg: #000000;
  --fg: #ffffff;
  --muted: #8a8a8a;
  --glass: rgba(255,255,255,.06);
  --line: rgba(255,255,255,.14);
  --display: "Archivo Black", "Arial Black", Impact, sans-serif;
  --body: "Noto Sans Thai", system-ui, -apple-system, "Segoe UI", sans-serif;
  color-scheme: dark;
}
html, body { height: 100%; }
*, *::before, *::after { -webkit-tap-highlight-color: transparent; }
button, a, label, summary, [role="button"], .btn, .about, .soc, .back, .close { -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; touch-action: manipulation; }
button:focus:not(:focus-visible), a:focus:not(:focus-visible), [tabindex]:focus:not(:focus-visible) { outline: none; }
::selection { background: rgba(255,255,255,.2); }
body { background: var(--bg); color: var(--fg); font-family: var(--body); margin: 0; overflow-x: hidden; }
#snow { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
.stage {
  position: relative; z-index: 1; min-height: 100%; box-sizing: border-box;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 18px; padding-block: 48px;
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
  text-align: center;
}
.tag {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 9px 20px 9px 16px; border-radius: 999px;
  font-size: 10px; font-weight: 700; letter-spacing: .26em; text-transform: uppercase; color: #f2f2f2;
  background: linear-gradient(180deg, rgba(255,255,255,.09), rgba(0,0,0,.45));
  border: 1px solid rgba(255,255,255,.16);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.18), inset 0 -8px 14px rgba(0,0,0,.35), 0 6px 24px rgba(0,0,0,.6);
  backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2);
}
.tag::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #cfcfcf; box-shadow: 0 0 6px rgba(255,255,255,.5); }
h1 {
  margin: 0; font-family: var(--display); font-weight: 400;
  font-size: clamp(1.5rem, 7.8vw, 6.25rem); line-height: 1; letter-spacing: -.02em; max-width: 100%;
  text-transform: uppercase; white-space: nowrap; min-height: 1em;
}
.cursor { display: inline-block; width: .06em; height: .86em; margin-left: .06em; background: var(--fg); vertical-align: -.06em; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.sub { margin: 0; font-size: 13px; color: var(--muted); }
.sub b { color: var(--fg); font-weight: 600; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 6px; }
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 11px 22px; border-radius: 999px; font: 600 13px/1 var(--body);
  text-decoration: none; cursor: pointer; border: 1px solid var(--line);
  transition: transform .15s ease, background .15s ease;
}
.btn:hover { transform: translateY(-1px); }
.btn svg { width: 16px; height: 16px; flex: none; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.btn:focus-visible { outline: 2px solid var(--fg); outline-offset: 3px; }
.btn.primary { background: var(--fg); color: #000; border-color: var(--fg); }
.btn.ghost { background: var(--glass); color: var(--fg); backdrop-filter: blur(8px); }
.btn.ghost:hover { background: rgba(255,255,255,.12); }
.about {
  width: min(100%, 420px); box-sizing: border-box; margin-top: 18px;
  display: flex; align-items: center; gap: 14px; text-align: left;
  padding: 14px 16px; border-radius: 16px;
  background: var(--glass); border: 1px solid var(--line); backdrop-filter: blur(10px);
}
.about .ico { flex: none; width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; background: rgba(255,255,255,.1); font-size: 11px; font-weight: 700; letter-spacing: .04em; }
.about .ico img { width: 22px; height: 22px; object-fit: contain; display: block; }
.about .txt { min-width: 0; flex: 1; }
.about strong { display: block; font-size: 12px; letter-spacing: .12em; }
.about span { display: block; font-size: 11px; color: var(--muted); margin-top: 2px; }
.about .plus { color: var(--muted); font-size: 18px; }
.about { cursor: pointer; transition: background .15s ease; }
.about:hover { background: rgba(255,255,255,.1); }
.about:focus-visible { outline: 2px solid var(--fg); outline-offset: 3px; }

.overlay {
  position: fixed; inset: 0; z-index: 20; display: grid; place-items: center;
  padding-block: 24px;
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
  background: rgba(0,0,0,.6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  opacity: 0; pointer-events: none; transition: opacity .25s ease;
}
.overlay.open { opacity: 1; pointer-events: auto; }
.modal {
  position: relative; box-sizing: border-box; width: min(100%, 960px);
  padding: clamp(24px, 5vw, 52px);
  display: flex; flex-direction: column; gap: clamp(18px, 3vw, 28px); align-items: flex-start; text-align: left;
  border-radius: 28px; background: #050506; border: 1px solid rgba(255,255,255,.14);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.06), 0 30px 80px rgba(0,0,0,.8);
  transform: translateY(14px) scale(.98); transition: transform .25s ease;
}
.overlay.open .modal { transform: none; }
.pill {
  display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px 8px 12px; border-radius: 999px;
  background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14);
  font-size: 10px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase;
}
.pill i { width: 9px; height: 9px; border-radius: 50%; background: #cfcfcf; box-shadow: 0 0 6px rgba(255,255,255,.4); color: #000; display: grid; place-items: center; font: 700 8px/1 var(--body); font-style: normal; }
.modal h2 { margin: 0; font-family: "Prompt", var(--body); font-weight: 800; font-size: clamp(2rem, 7vw, 4.5rem); line-height: 1.12; text-wrap: balance; }
.modal h2 .grad {
  display: block; font-family: var(--display); font-weight: 400; text-transform: uppercase; letter-spacing: -.01em;
  font-size: .92em; max-width: 100%; overflow-wrap: anywhere;
  background: linear-gradient(90deg, #fff 30%, #8b8f98 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent;
}
.modal p { margin: 0; font-size: clamp(13px, 2.4vw, 17px); color: #e6e6e6; }
.close {
  position: absolute; top: clamp(16px, 3vw, 28px); right: clamp(16px, 3vw, 28px);
  width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,.1);
  background: rgba(255,255,255,.07); color: var(--fg); font-size: 20px; cursor: pointer;
  display: grid; place-items: center; transition: background .15s ease;
}
.close:hover { background: rgba(255,255,255,.14); }
.close:focus-visible { outline: 2px solid var(--fg); outline-offset: 3px; }

.secret { cursor: inherit; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.overlay.login { z-index: 30; }

.members {
  position: fixed; inset: 0; z-index: 15; overflow-y: auto; overflow-x: hidden;
  background: rgba(0,0,0,.6); -webkit-overflow-scrolling: touch;
  visibility: hidden; opacity: 0; transition: opacity .25s ease, visibility 0s linear .25s;
}
.members.open { visibility: visible; opacity: 1; transition-delay: 0s; }
body.mopen .stage { visibility: hidden; }
.mwrap {
  box-sizing: border-box; min-height: 100%;
  padding-top: calc(72px + env(safe-area-inset-top, 0px)); padding-bottom: 80px;
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
  display: flex; flex-direction: column; align-items: center; gap: 22px;
}
.back {
  position: fixed; z-index: 2; top: calc(env(safe-area-inset-top, 0px) + 14px); left: max(16px, env(safe-area-inset-left, 0px));
  display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 999px;
  background: rgba(20,20,20,.7); border: 1px solid var(--line); color: var(--fg);
  font: 600 12px/1 var(--body); cursor: pointer; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
}
.back:hover { background: rgba(255,255,255,.14); }
.back:focus-visible, .msearch:focus-visible, .switch input:focus-visible { outline: 2px solid var(--fg); outline-offset: 3px; }
.mhead {
  box-sizing: border-box; width: min(100%, 560px); text-align: center; padding: 26px 20px; border-radius: 22px;
  background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.02));
  border: 1px solid var(--line); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
}
.mhead h2 { margin: 0; font-family: var(--display); font-weight: 400; font-size: clamp(1.6rem, 6.5vw, 2.6rem); line-height: 1; text-transform: uppercase; letter-spacing: -.01em; }
.mhead .bar { width: 44px; height: 3px; border-radius: 2px; background: var(--fg); margin: 12px auto; }
.mhead p { margin: 0; font-size: 12px; color: var(--muted); }
.mtools {
  box-sizing: border-box; width: min(100%, 560px); display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between;
  padding: 10px 12px; border-radius: 14px; background: var(--glass); border: 1px solid var(--line); backdrop-filter: blur(10px);
}
.msearch {
  flex: 1 1 180px; min-width: 0; box-sizing: border-box; padding: 9px 12px; border-radius: 10px;
  background: rgba(255,255,255,.05); border: 1px solid var(--line); color: var(--fg); font: 400 12px/1.2 var(--body);
}
.msearch::placeholder { color: var(--muted); }
.switch { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; color: #d0d0d0; cursor: pointer; }
.switch input {
  appearance: none; -webkit-appearance: none; margin: 0; position: relative; width: 36px; height: 20px; border-radius: 999px;
  background: rgba(255,255,255,.14); border: 1px solid var(--line); cursor: pointer; transition: background .15s ease;
}
.switch input::after { content: ""; position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; border-radius: 50%; background: #fff; transition: transform .15s ease; }
.switch input:checked { background: #2d7cff; }
.switch input:checked::after { transform: translateX(16px); }
.msec { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 560px) minmax(0, 1fr); column-gap: 16px; align-items: start; }
.rlabel {
  grid-column: 1; justify-self: end; position: sticky; top: calc(64px + env(safe-area-inset-top, 0px)); z-index: 1;
  display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 12px;
  background: rgba(10,10,10,.82); border: 1px solid var(--line); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  font: 700 12px/1 var(--body); letter-spacing: .14em; text-transform: uppercase;
}
.rlabel svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.cards { grid-column: 2; display: flex; flex-wrap: wrap; justify-content: center; gap: 20px 18px; }
.msec + .msec { margin-top: 72px; }
.card {
  position: relative; overflow: hidden; aspect-ratio: 3 / 4.4; box-sizing: border-box; padding: 12px 10px; flex: 0 0 min(165px, calc(50% - 9px));
  display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 5px; text-align: center;
  border-radius: 16px; background: #0b0b0c; border: 1px solid var(--line);
}
.card .ph { position: absolute; inset: 0; display: grid; place-items: center; background: radial-gradient(120% 80% at 50% 25%, #2b2b2f, #09090a 70%); }
.card .ph img { width: 46%; height: auto; opacity: .3; }
.card .ph img.photo { width: 100%; height: 100%; object-fit: cover; opacity: 1; }
.card::after { content: ""; position: absolute; inset: auto 0 0 0; height: 58%; background: linear-gradient(0deg, #000 12%, transparent); }
.card > :not(.ph) { position: relative; z-index: 1; }
.badge { padding: 3px 9px; border-radius: 999px; background: #fff; color: #000; font: 800 8px/1.2 var(--body); letter-spacing: .12em; text-transform: uppercase; }
.card .nm { font: 700 13px/1.2 var(--body); max-width: 100%; overflow-wrap: anywhere; }
.card .tt { font-size: 10px; color: var(--muted); }
.card .dot { width: 6px; height: 6px; border-radius: 50%; background: #5a5a5a; }
.mempty { margin: 24px 0; font-size: 13px; color: var(--muted); }
@media (max-width: 820px) {
  .msec { grid-template-columns: minmax(0, 1fr); row-gap: 12px; justify-items: center; }
  .rlabel { grid-column: 1; justify-self: center; }
  .cards { grid-column: 1; width: min(100%, 560px); }
}

.lmodal {
  position: relative; box-sizing: border-box; width: min(100%, 360px); padding: 22px 20px 20px;
  display: flex; flex-direction: column; gap: 8px; border-radius: 18px;
  background: #0c0c0d; border: 1px solid rgba(255,255,255,.14); box-shadow: 0 30px 80px rgba(0,0,0,.8);
}
.lmodal h3 { margin: 0 0 8px; text-align: center; font: 800 13px/1 var(--body); letter-spacing: .06em; }
.lmodal label { font-size: 10px; color: var(--muted); margin-top: 4px; }
.lmodal input {
  box-sizing: border-box; width: 100%; padding: 11px 12px; border-radius: 10px;
  background: rgba(255,255,255,.05); border: 1px solid var(--line); color: var(--fg); font: 400 13px/1.2 var(--body);
}
.lmodal input::placeholder { color: #666; }
.lmodal input:focus-visible { outline: 2px solid #2d7cff; outline-offset: 1px; }
.lmodal label.lchk { display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 12px; color: var(--fg); cursor: pointer; }
.lmodal label.lchk input { width: 16px; height: 16px; padding: 0; margin: 0; accent-color: #fff; }
.lmsg { min-height: 16px; margin: 4px 0 0; font-size: 11px; color: #ffb4b4; }
.lbtn { margin-top: 2px; padding: 12px; border: 0; border-radius: 10px; cursor: pointer; background: linear-gradient(180deg, #2d8bff, #0a6cf0); color: #fff; font: 800 12px/1 var(--body); letter-spacing: .08em; }
.lbtn:hover { filter: brightness(1.1); }
.lbtn:focus-visible, .lclose:focus-visible { outline: 2px solid var(--fg); outline-offset: 3px; }
.lclose { position: absolute; top: 10px; right: 10px; width: 28px; height: 28px; border-radius: 50%; border: 0; background: transparent; color: #bbb; font-size: 13px; cursor: pointer; }
.lclose:hover { background: rgba(255,255,255,.1); color: #fff; }
@media (prefers-reduced-motion: reduce) { .cursor { animation: none; } .overlay, .modal, .members { transition: none; } }
@keyframes rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes glow { 0%, 100% { text-shadow: 0 0 0 rgba(255,255,255,0); } 50% { text-shadow: 0 0 30px rgba(255,255,255,.28); } }
@keyframes shake { 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
@keyframes pop { from { opacity: 0; transform: scale(.9); } to { opacity: 1; transform: none; } }
.stage > * { animation: rise .8s cubic-bezier(.2,.7,.2,1) backwards; }
.stage > .tag { animation-delay: .05s; }
.stage > h1 { animation: rise .8s cubic-bezier(.2,.7,.2,1) .15s backwards, glow 4.5s ease-in-out 1.2s infinite; }
.stage > .sub { animation-delay: .35s; }
.stage > .actions { animation-delay: .5s; }
.stage > .about { animation-delay: .65s; }
.btn.primary:hover { box-shadow: 0 0 24px rgba(255,255,255,.35); }
.btn:active { transform: scale(.97); }
.about .plus { transition: transform .2s ease, color .2s ease; }
.about:hover .plus { transform: translateX(4px); color: var(--fg); }
.overlay.open .modal > * { animation: rise .5s cubic-bezier(.2,.7,.2,1) backwards; }
.overlay.open .modal > :nth-child(2) { animation-delay: .08s; }
.overlay.open .modal > :nth-child(3) { animation-delay: .16s; }
.overlay.open .modal > :nth-child(4) { animation-delay: .24s; }
.members.open .mhead { animation: pop .5s ease backwards; }
.members.open .mtools { animation: rise .5s ease .1s backwards; }
.members.open .rlabel { animation: pop .45s ease .15s backwards; }
.card { animation: rise .55s cubic-bezier(.2,.7,.2,1) backwards; transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
.card:hover { transform: translateY(-5px); border-color: rgba(255,255,255,.34); box-shadow: 0 14px 34px rgba(0,0,0,.6); }
.card .ph img { transition: transform .4s ease, opacity .3s ease; }
.card:hover .ph img { transform: scale(1.06); opacity: .45; }
.card:hover .ph img.photo { opacity: 1; }
.lmodal.shake { animation: shake .4s ease; }

.overlay.admin { z-index: 40; }
.apanel {
  box-sizing: border-box; width: min(100%, 560px); max-height: calc(100% - 8px); overflow-y: auto;
  padding: 20px; border-radius: 20px; background: #0b0b0c; border: 1px solid rgba(255,255,255,.14);
  box-shadow: 0 30px 80px rgba(0,0,0,.8); display: flex; flex-direction: column; gap: 14px;
  transform: translateY(14px) scale(.98); transition: transform .25s ease;
}
.overlay.open .apanel { transform: none; }
.ahead { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; }
.ahead h3 { margin: 0; font: 800 14px/1 var(--body); letter-spacing: .1em; }
.aact { display: flex; flex-wrap: wrap; gap: 8px; }
.abtn { padding: 8px 14px; border-radius: 999px; border: 1px solid var(--line); background: #fff; color: #000; font: 700 12px/1 var(--body); cursor: pointer; }
.abtn.ghostb { background: var(--glass); color: var(--fg); }
.abtn:hover { filter: brightness(1.12); }
.abtn:focus-visible, .aform input:focus-visible, .aform select:focus-visible { outline: 2px solid #2d7cff; outline-offset: 2px; }
.aform { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.aform .full { grid-column: 1 / -1; }
.aform label { display: flex; flex-direction: column; gap: 4px; font-size: 10px; color: var(--muted); min-width: 0; }
.aform input, .aform select {
  box-sizing: border-box; width: 100%; padding: 10px 11px; border-radius: 10px; min-width: 0;
  background: rgba(255,255,255,.05); border: 1px solid var(--line); color: var(--fg); font: 400 13px/1.2 var(--body);
}
.aform select option { background: #111; color: #fff; }
.aform .go { padding: 11px; border: 0; border-radius: 10px; background: linear-gradient(180deg, #2d8bff, #0a6cf0); color: #fff; font: 800 12px/1 var(--body); cursor: pointer; }
.aform .seg { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.segcap { font-size: 10px; color: var(--muted); }
.aform input[type=file]::file-selector-button { margin-right: 10px; padding: 6px 12px; border: 1px solid var(--line); border-radius: 8px; background: #1b1b1d; color: var(--fg); font: 600 12px var(--body); cursor: pointer; }
.segrow { display: flex; gap: 8px; }
.aform label.opt { flex: 1; flex-direction: row; gap: 0; font-size: 12px; color: var(--fg); cursor: pointer; position: relative; }
.opt input { position: absolute; opacity: 0; width: 100%; height: 100%; inset: 0; margin: 0; cursor: pointer; padding: 0; }
.opt span { flex: 1; text-align: center; padding: 10px 6px; border-radius: 10px; background: rgba(255,255,255,.05); border: 1px solid var(--line); font: 700 12px/1.2 var(--body); transition: background .15s ease, color .15s ease; }
.opt input:checked + span { background: #fff; color: #000; border-color: #fff; }
.opt input:focus-visible + span { outline: 2px solid #2d7cff; outline-offset: 2px; }
.overlay.admin, .overlay.login { background: rgba(0,0,0,.35); backdrop-filter: none; -webkit-backdrop-filter: none; }
body.aopen .stage, body.aopen .members, body.aopen #overlay { visibility: hidden; }
.anote { margin: 0; font-size: 10px; color: var(--muted); }
.socials { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 4px; animation: rise .8s cubic-bezier(.2,.7,.2,1) .8s backwards; }
.socials:empty { display: none; }
.soc {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-width: 46px; height: 46px; box-sizing: border-box; padding: 0 12px;
  border-radius: 999px; background: var(--glass); border: 1px solid var(--line); color: var(--fg); text-decoration: none;
  font: 600 12px/1 var(--body); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  transition: transform .2s ease, background .2s ease, box-shadow .2s ease;
}
.soc:hover { transform: translateY(-3px); background: rgba(255,255,255,.14); box-shadow: 0 8px 22px rgba(0,0,0,.6); }
.soc:focus-visible { outline: 2px solid var(--fg); outline-offset: 3px; }
.soc img { width: 24px; height: 24px; object-fit: contain; display: block; }
.soc.logo { width: 46px; padding: 0; }
.soc svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.asec { margin: 6px 0 -4px; padding-top: 12px; border-top: 1px solid var(--line); font: 800 11px/1 var(--body); letter-spacing: .14em; text-transform: uppercase; }
.asec:first-of-type { border-top: 0; padding-top: 0; }
.alist .thumb.contain { background-size: contain; background-color: #151517; width: 40px; height: 40px; }
.alist .who span { overflow-wrap: anywhere; }

.alist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.alist li { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 12px; background: var(--glass); border: 1px solid var(--line); animation: rise .35s ease backwards; }
.alist .thumb { flex: none; width: 34px; height: 44px; border-radius: 8px; background: #151517 center / cover no-repeat; }
.alist .who { flex: 1; min-width: 0; }
.alist .who b { display: block; font-size: 13px; overflow-wrap: anywhere; }
.alist .who span { font-size: 10px; color: var(--muted); }
.alist .del { flex: none; padding: 7px 11px; border-radius: 999px; border: 1px solid rgba(255,120,120,.4); background: transparent; color: #ff9d9d; font: 700 11px/1 var(--body); cursor: pointer; }
.alist .del:hover { background: rgba(255,120,120,.14); }
@media (max-width: 440px) { .aform { grid-template-columns: minmax(0, 1fr); } }
@media (prefers-reduced-motion: reduce) {
  .stage > *, .stage > h1, .overlay.open .modal > *, .members.open .mhead, .members.open .mtools, .members.open .rlabel, .card, .alist li, .lmodal.shake, .socials { animation: none !important; }
  .card, .card .ph img, .apanel { transition: none; }
}

.mlinks { display: flex; gap: 7px; justify-content: center; margin-top: 3px; }
.mlinks a { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; color: #fff; text-decoration: none;
  background: rgba(255,255,255,.1); border: 1px solid var(--line); transition: transform .2s ease, background .2s ease, color .2s ease; }
.mlinks a:hover { background: #fff; color: #000; transform: translateY(-2px); }
.mlinks a:focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }
.mlinks svg { width: 15px; height: 15px; display: block; }
.aform [hidden] { display: none !important; }
.aform label.chk { flex-direction: row; align-items: center; gap: 8px; font-size: 12px; color: var(--fg); cursor: pointer; }
.aform label.chk input { width: 16px; height: 16px; padding: 0; margin: 0; accent-color: #fff; }
.abtn.cancelb { padding: 11px; border-radius: 10px; }
.alist .btns { flex: none; display: flex; gap: 6px; }
.alist .edit { flex: none; padding: 7px 11px; border-radius: 999px; border: 1px solid rgba(255,255,255,.35); background: transparent; color: #fff; font: 700 11px/1 var(--body); cursor: pointer; }
.alist .edit:hover { background: rgba(255,255,255,.14); }
.alist li.editing { border-color: #fff; background: rgba(255,255,255,.1); }
.alist .who .lk { display: block; margin-top: 2px; }

/* Announcements */
.overlay.ann { z-index: 50; }
.annmodal {
  position: relative; box-sizing: border-box; width: min(100%, 460px);
  max-height: calc(100vh - 32px); max-height: calc(100dvh - 32px);
  overflow-y: auto; -webkit-overflow-scrolling: touch;
  padding: 18px; border-radius: 22px; background: #0b0b0c; border: 1px solid rgba(255,255,255,.14);
  box-shadow: 0 30px 80px rgba(0,0,0,.8); display: flex; flex-direction: column; gap: 14px;
  transform: translateY(14px) scale(.98); transition: transform .25s ease;
}
.overlay.open .annmodal { transform: none; }
.annitem img { display: block; width: auto; max-width: 100%; height: auto; max-height: 50vh; max-height: 50dvh; margin: 12px auto 0; object-fit: contain; border-radius: 14px; }
.annitem h3 { margin: 0 0 6px; font: 800 18px/1.3 var(--body); overflow-wrap: anywhere; }
.annitem p { margin: 0; font-size: 14px; color: #e6e6e6; white-space: pre-line; overflow-wrap: anywhere; }
.annitem + .annitem { padding-top: 14px; border-top: 1px solid var(--line); }
.annmodal .abtn { padding: 12px; flex: none; }
.aform textarea {
  box-sizing: border-box; width: 100%; padding: 10px 11px; border-radius: 10px; min-width: 0; resize: vertical;
  background: rgba(255,255,255,.05); border: 1px solid var(--line); color: var(--fg); font: 400 13px/1.4 var(--body);
}
.aform textarea:focus-visible, .aform input[type=datetime-local]:focus-visible { outline: 2px solid #2d7cff; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .annmodal { transition: none; } }
</style>
</head>
<body>
<canvas id="snow" aria-hidden="true"></canvas>

<main class="stage">
  <div class="tag">Born of Always G</div>
  <h1 aria-label="Always G"><span id="typed"></span><i class="cursor"></i></h1>
  <p class="sub">Welcome To <b>Always G</b> Home</p>
  <div class="actions">
    <a class="btn primary" href="#members"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>รายชื่อสมาชิก</a>
    <a class="btn ghost" id="discordBtn" href="https://discord.com/users/1423275563560341534" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>Discord</a>
  </div>
  <div class="about" id="openDev" role="button" tabindex="0" aria-haspopup="dialog">
    <div class="ico"><img id="logoImg" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext x='50' y='72' font-size='72' font-family='Arial Black,Arial,sans-serif' font-weight='900' text-anchor='middle' fill='white'%3EG%3C/text%3E%3C/svg%3E" alt="Always G"></div>
    <div class="txt">
      <strong>DETAILS</strong>
      <span>อ่านประวัติความเป็นมาของพวกเรา</span>
    </div>
    <div class="plus">→</div>
  </div>
  <div class="socials" id="socials" aria-label="ช่องทางติดต่อ"></div>
</main>

<div class="overlay" id="overlay" aria-hidden="true">
  <section class="modal" role="dialog" aria-modal="true" aria-labelledby="devTitle">
    <button class="close" id="closeDev" aria-label="ปิด">&#x2715;</button>
    <div class="pill"><i></i>AG</div>
    <h2 id="devTitle">เกี่ยวกับ<span class="grad">Always G</span></h2>
    <p>กำเนินขึ้นจาก <span id="xin" class="secret">XIN TOWN</span> และกำลังเดินทางต่อ...</p>
  </section>
</div>

<div class="members" id="members" aria-hidden="true">
  <button class="back" id="backBtn" type="button">&larr; ย้อนกลับ</button>
  <div class="mwrap">
    <header class="mhead">
      <h2>Gang Members</h2>
      <div class="bar"></div>
      <p>รายชื่อของแก๊งค์ Always G</p>
    </header>
    <div class="mtools">
      <input class="msearch" id="msearch" type="search" placeholder="ค้นหาสมาชิก..." autocomplete="off" aria-label="ค้นหาสมาชิก">
      <label class="switch"><input type="checkbox" id="onlyLead"><span>เฉพาะหัวหน้า</span></label>
    </div>
    <div id="mlist" style="width:100%"></div>
  </div>
</div>

<div class="overlay login" id="loginOv" aria-hidden="true">
  <form class="lmodal" id="loginForm" role="dialog" aria-modal="true" aria-labelledby="loginTitle" novalidate>
    <button class="lclose" id="loginClose" type="button" aria-label="ปิด">&#x2715;</button>
    <h3 id="loginTitle">BACKEND LOGIN</h3>
    <label for="lu">Username</label>
    <input id="lu" name="username" type="text" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="กรอกชื่อผู้ใช้">
    <label for="lp">Password</label>
    <input id="lp" name="password" type="password" autocomplete="current-password" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="กรอกรหัสผ่าน">
    <label class="lchk"><input id="lr" type="checkbox" checked>จดจำอุปกรณ์นี้ (เข้าสู่ระบบอัตโนมัติ)</label>
    <p class="lmsg" id="lmsg" role="status"></p>
    <button class="lbtn" type="submit">LOGIN</button>
  </form>
</div>

<div class="overlay ann" id="annOv" aria-hidden="true">
  <section class="annmodal" role="dialog" aria-modal="true" aria-label="ประกาศ">
    <div id="annBody"></div>
    <button class="abtn" id="annClose" type="button">รับทราบ</button>
  </section>
</div>

<div class="overlay admin" id="adminOv" aria-hidden="true">
  <section class="apanel" role="dialog" aria-modal="true" aria-labelledby="adTitle">
    <div class="ahead">
      <h3 id="adTitle">ADMIN PANEL</h3>
      <div class="aact">
        <button class="abtn ghostb" id="adOut" type="button">ออกจากระบบ</button>
        <button class="abtn" id="adReset" type="button">ปิดเมนู</button>
      </div>
    </div>
    <div class="asec" id="adSecTitle">เพิ่มสมาชิก</div>
    <form class="aform" id="adForm" novalidate>
      <label>ชื่อสมาชิก<input id="adName" type="text" maxlength="40" placeholder="เช่น John Always"></label>
      <label>@userroblox<input id="adTitleIn" type="text" maxlength="30" placeholder="เช่น @Roblox"></label>
      <div class="seg" id="adRole" role="radiogroup" aria-label="กลุ่ม"><span class="segcap">กลุ่ม</span><div class="segrow"><label class="opt"><input type="radio" name="adRoleR" value="founder"><span>Founder</span></label><label class="opt"><input type="radio" name="adRoleR" value="leader"><span>Leader</span></label><label class="opt"><input type="radio" name="adRoleR" value="member" checked><span>Member</span></label></div></div>
      <label class="full">Instagram (ไม่บังคับ)<input id="adIg" type="url" inputmode="url" autocomplete="off" placeholder="https://instagram.com/ชื่อผู้ใช้"></label>
      <label class="full">TikTok (ไม่บังคับ)<input id="adTk" type="url" inputmode="url" autocomplete="off" placeholder="https://tiktok.com/@ชื่อผู้ใช้"></label>
      <label class="full">Discord (ไม่บังคับ)<input id="adDc" type="url" inputmode="url" autocomplete="off" placeholder="https://discord.com/users/ไอดี"></label>
      <label class="full">รูปภาพ (ไม่บังคับ)<input id="adPhoto" type="file" accept="image/*"></label>
      <label class="chk full" id="adRmImgWrap" hidden><input id="adRmImg" type="checkbox">ลบรูปเดิมของสมาชิกคนนี้</label>
      <button class="go full" id="adSubmit" type="submit">เพิ่มสมาชิก</button>
      <button class="abtn ghostb cancelb full" id="adCancel" type="button" hidden>ยกเลิกการแก้ไข</button>
    </form>
    <p class="anote" id="adNote"></p>
    <ul class="alist" id="adList"></ul>

    <div class="asec">ประกาศ</div>
    <form class="aform" id="anForm" novalidate>
      <label class="full">หัวข้อประกาศ<input id="anTitle" type="text" maxlength="80" placeholder="เช่น ประกาศรับสมัครสมาชิก"></label>
      <label class="full">ข้อความ<textarea id="anText" rows="4" maxlength="1000" placeholder="รายละเอียดประกาศ"></textarea></label>
      <label class="full">รูปภาพ (ไม่บังคับ)<input id="anPhoto" type="file" accept="image/*"></label>
      <label class="full">แสดงถึงวันที่ / เวลา<input id="anExp" type="datetime-local"></label>
      <button class="go full" type="submit">โพสต์ประกาศ</button>
    </form>
    <p class="anote" id="anNote">มีประกาศได้ 1 อัน โพสต์ใหม่จะแทนที่อันเดิม และขึ้นทุกครั้งที่เปิดเว็บจนกว่าจะหมดอายุ</p>
    <ul class="alist" id="anList"></ul>
  </section>
</div>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
<script>
(function () {
  var text = "Always G", el = document.getElementById("typed");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { el.textContent = text; }
  else {
    var i = 0, dir = 1;
    (function tick() {
      i += dir; el.textContent = text.slice(0, i);
      var wait = dir === 1 ? 140 : 70;
      if (i === text.length) { dir = -1; wait = 2600; }
      else if (i === 0) { dir = 1; wait = 700; }
      setTimeout(tick, wait);
    })();
  }

  var ov = document.getElementById("overlay"), openBtn = document.getElementById("openDev"), closeBtn = document.getElementById("closeDev");
  function openM() { ov.classList.add("open"); ov.setAttribute("aria-hidden", "false"); closeBtn.focus(); }
  function closeM() { ov.classList.remove("open"); ov.setAttribute("aria-hidden", "true"); openBtn.focus(); }
  openBtn.addEventListener("click", openM);
  openBtn.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openM(); } });
  closeBtn.addEventListener("click", closeM);
  ov.addEventListener("click", function (e) { if (e.target === ov) closeM(); });

  var SUPABASE_URL = "https://boifjxzgnbtyvlwwmsgm.supabase.co", SUPABASE_KEY = "sb_publishable_pCdX7koW0hq5yTKdWCymHA_TBKy6BV3";
  var sb = null;
  try { if (SUPABASE_URL && SUPABASE_KEY && window.supabase) sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY); } catch (err) { sb = null; }

  var MEMBERS = [
    { role: "founder", name: "Founder Name", title: "THE BOSS", img: "" },
    { role: "leader", name: "Leader Name 1", title: "หัวหน้า", img: "" },
    { role: "leader", name: "Leader Name 2", title: "หัวหน้า", img: "" },
    { role: "member", name: "Member Name 1", title: "สมาชิก", img: "" },
    { role: "member", name: "Member Name 2", title: "สมาชิก", img: "" },
    { role: "member", name: "Member Name 3", title: "สมาชิก", img: "" }
  ];
  var DEFAULT_MEMBERS = MEMBERS.slice();
  if (sb) MEMBERS = [];
  else try { var saved = JSON.parse(localStorage.getItem("ag_members") || "null"); if (Array.isArray(saved)) MEMBERS = saved; } catch (err) {}
  var ROLES = {
    founder: { label: "Founder", svg: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8z"/>' },
    leader:  { label: "Leader",  svg: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>' },
    member:  { label: "Member",  svg: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>' }
  };
  var logoSrc = (document.querySelector(".about .ico img") || {}).src || "";
  var mEl = document.getElementById("members"), mList = document.getElementById("mlist"),
      mSearch = document.getElementById("msearch"), onlyLead = document.getElementById("onlyLead");

  function mk(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  var MPLAT = { instagram: "Instagram", tiktok: "TikTok", discord: "Discord" };
  var MICON = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>'
  };
  function memberLinks(m) {
    var L = m.links || {}, box = mk("div", "mlinks"), any = false;
    ["instagram", "tiktok", "discord"].forEach(function (p) {
      var u = L[p]; if (typeof u !== "string" || !/^https:\/\//i.test(u)) return;
      var a = mk("a"); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.title = MPLAT[p]; a.setAttribute("aria-label", MPLAT[p] + " ของ " + m.name); a.innerHTML = MICON[p];
      box.appendChild(a); any = true;
    });
    return any ? box : null;
  }
  function renderMembers() {
    var q = mSearch.value.trim().toLowerCase(), lead = onlyLead.checked, shown = 0, n = 0;
    mList.textContent = "";
    ["founder", "leader", "member"].forEach(function (role) {
      if (lead && role === "member") return;
      var items = MEMBERS.filter(function (m) { return m.role === role && (!q || m.name.toLowerCase().indexOf(q) > -1); });
      if (!items.length) return;
      shown += items.length;
      var sec = mk("section", "msec"), label = mk("div", "rlabel");
      label.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ROLES[role].svg + "</svg>";
      label.appendChild(document.createTextNode(ROLES[role].label));
      var cards = mk("div", "cards");
      items.forEach(function (m) {
        var c = mk("article", "card"), ph = mk("div", "ph"), im = document.createElement("img");
        c.style.animationDelay = (n++ * 70) + "ms";
        if (m.img) { im.src = m.img; im.className = "photo"; } else { im.src = logoSrc; }
        im.alt = m.img ? m.name : ""; ph.appendChild(im);
        c.appendChild(ph); c.appendChild(mk("span", "badge", ROLES[role].label));
        c.appendChild(mk("div", "nm", m.name)); c.appendChild(mk("div", "tt", m.title)); c.appendChild(memberLinks(m) || mk("i", "dot"));
        cards.appendChild(c);
      });
      sec.appendChild(label); sec.appendChild(cards); mList.appendChild(sec);
    });
    if (!shown) mList.appendChild(mk("p", "mempty", "ไม่พบสมาชิกที่ค้นหา"));
  }
  mSearch.addEventListener("input", renderMembers);
  onlyLead.addEventListener("change", renderMembers);
  renderMembers();
  function loadMembers() {
    if (!sb) return;
    sb.from("members").select("*").order("sort", { ascending: true }).order("id", { ascending: true }).then(function (r) {
      if (r.error) return;
      MEMBERS = (r.data || []).map(function (m) { return { id: m.id, role: m.role, name: m.name, title: m.title || "", img: m.img || "", links: m.links || {}, sort: m.sort || 0 }; });
      renderMembers(); if (ad.classList.contains("open")) renderAdmin();
    });
  }

  function showMembers(on) {
    if (on === mEl.classList.contains("open")) return;
    mEl.classList.toggle("open", on); document.body.classList.toggle("mopen", on); mEl.setAttribute("aria-hidden", on ? "false" : "true");
    if (on) { mEl.scrollTop = 0; document.getElementById("backBtn").focus(); }
  }
  function route() { showMembers(location.hash === "#members"); }
  window.addEventListener("hashchange", route);
  document.getElementById("backBtn").addEventListener("click", function () { location.hash = ""; showMembers(false); });
  route();

  var lo = document.getElementById("loginOv"), lf = document.getElementById("loginForm"),
      lu = document.getElementById("lu"), lp = document.getElementById("lp"), lmsg = document.getElementById("lmsg");
  function openLogin() { lmsg.textContent = ""; lo.classList.add("open"); lo.setAttribute("aria-hidden", "false"); lu.focus(); }
  function closeLogin() { lo.classList.remove("open"); lo.setAttribute("aria-hidden", "true"); lp.value = ""; }
  var authed = false;
  if (sb) {
    document.getElementById("lr").parentNode.hidden = true;
    document.querySelector('label[for="lu"]').textContent = "Email"; lu.placeholder = "กรอกอีเมลแอดมิน";
  }
  document.getElementById("xin").addEventListener("click", function () {
    if (sb) { sb.auth.getSession().then(function (r) { if (r.data && r.data.session) openAdmin(); else openLogin(); }); return; }
    if (authed) { openAdmin(); return; }
    isRemembered().then(function (ok) { if (ok) { authed = true; openAdmin(); } else openLogin(); });
  });
  document.getElementById("loginClose").addEventListener("click", closeLogin);
  lo.addEventListener("click", function (e) { if (e.target === lo) closeLogin(); });
  var ADMIN_HASH = "9b2bae73c1fe7033f1b65c72483fa7b54ef4d0265482d157a9c1c569ff073f1e", fails = 0, lockUntil = 0;
  function sha256js(str) {
    var K = [], P = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311];
    for (var i = 0; i < 64; i++) K[i] = Math.floor((Math.pow(P[i], 1 / 3) % 1) * 4294967296) | 0;
    var H = [2,3,5,7,11,13,17,19].map(function (n) { return Math.floor((Math.pow(n, .5) % 1) * 4294967296) | 0; });
    var m = Array.prototype.slice.call(new TextEncoder().encode(str)), bl = m.length * 8;
    m.push(0x80); while (m.length % 64 !== 56) m.push(0);
    var hi = Math.floor(bl / 4294967296), lo = bl >>> 0;
    [hi, lo].forEach(function (v) { m.push((v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255); });
    function rr(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (var o = 0; o < m.length; o += 64) {
      var w = [];
      for (var t = 0; t < 16; t++) w[t] = (m[o + 4*t] << 24) | (m[o + 4*t + 1] << 16) | (m[o + 4*t + 2] << 8) | m[o + 4*t + 3];
      for (t = 16; t < 64; t++) {
        var s0 = rr(w[t-15], 7) ^ rr(w[t-15], 18) ^ (w[t-15] >>> 3), s1 = rr(w[t-2], 17) ^ rr(w[t-2], 19) ^ (w[t-2] >>> 10);
        w[t] = (w[t-16] + s0 + w[t-7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (t = 0; t < 64; t++) {
        var T1 = (h + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + w[t]) | 0;
        var T2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + T1) | 0; d = c; c = b; b = a; a = (T1 + T2) | 0;
      }
      H = [(H[0]+a)|0, (H[1]+b)|0, (H[2]+c)|0, (H[3]+d)|0, (H[4]+e)|0, (H[5]+f)|0, (H[6]+g)|0, (H[7]+h)|0];
    }
    return H.map(function (x) { return ("00000000" + (x >>> 0).toString(16)).slice(-8); }).join("");
  }
  function sha256(t) {
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      });
    }
    return Promise.resolve(sha256js(t));
  }
  var REM_KEY = "ag_remember", REM_MS = 30 * 24 * 60 * 60 * 1000;
  function remSig(t, exp) { return sha256("remember|" + t + "|" + exp + "|" + ADMIN_HASH); }
  function rememberDevice() {
    var a = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (var i = 0; i < 16; i++) a[i] = Math.floor(Math.random() * 256);
    var t = Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""), exp = Date.now() + REM_MS;
    remSig(t, exp).then(function (sig) {
      try { localStorage.setItem(REM_KEY, JSON.stringify({ t: t, exp: exp, sig: sig })); } catch (err) {}
    });
  }
  function forgetDevice() { try { localStorage.removeItem(REM_KEY); } catch (err) {} }
  function isRemembered() {
    var r; try { r = JSON.parse(localStorage.getItem(REM_KEY) || "null"); } catch (err) { r = null; }
    if (!r || typeof r.t !== "string" || typeof r.exp !== "number" || r.exp < Date.now()) { if (r) forgetDevice(); return Promise.resolve(false); }
    return remSig(r.t, r.exp).then(function (sig) { if (sig === r.sig) return true; forgetDevice(); return false; });
  }
  function bad(msg) {
    lmsg.textContent = msg; lf.classList.remove("shake"); void lf.offsetWidth; lf.classList.add("shake");
  }
  lf.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!lu.value.trim() || !lp.value) { bad("กรอกชื่อผู้ใช้และรหัสผ่านก่อน"); return; }
    if (sb) {
      sb.auth.signInWithPassword({ email: lu.value.trim(), password: lp.value }).then(function (r) {
        if (r.error) bad("อีเมลหรือรหัสผ่านไม่ถูกต้อง"); else { lu.value = ""; closeLogin(); openAdmin(); }
      });
      return;
    }
    if (Date.now() < lockUntil) { bad("ลองผิดหลายครั้ง รอสักครู่แล้วลองใหม่"); return; }
    var uv = lu.value.trim(), pv = lp.value;
    sha256("alwaysG|" + uv + "|" + pv).then(function (h) {
      return h === ADMIN_HASH || pv.trim() === pv ? h : sha256("alwaysG|" + uv + "|" + pv.trim());
    }).then(function (h) {
      if (h === ADMIN_HASH) { fails = 0; authed = true; lu.value = ""; if (document.getElementById("lr").checked) rememberDevice(); else forgetDevice(); closeLogin(); openAdmin(); }
      else { if (++fails >= 5) { lockUntil = Date.now() + 30000; fails = 0; } bad("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"); }
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (ad.classList.contains("open")) closeAdmin();
    else if (lo.classList.contains("open")) closeLogin();
    else if (ov.classList.contains("open")) closeM();
    else if (mEl.classList.contains("open")) { location.hash = ""; showMembers(false); }
  });

  var ad = document.getElementById("adminOv"), adList = document.getElementById("adList"), adForm = document.getElementById("adForm"),
      adName = document.getElementById("adName"), adTitleIn = document.getElementById("adTitleIn"), adRole = document.getElementById("adRole"),
      adPhoto = document.getElementById("adPhoto"), adNote = document.getElementById("adNote"), pendingImg = "",
      adIg = document.getElementById("adIg"), adTk = document.getElementById("adTk"), adDc = document.getElementById("adDc"),
      adRmImg = document.getElementById("adRmImg"), adRmImgWrap = document.getElementById("adRmImgWrap"), adSubmit = document.getElementById("adSubmit"),
      adCancel = document.getElementById("adCancel"), adSecTitle = document.getElementById("adSecTitle"), editIdx = -1;
  function saveMembers() {
    try { localStorage.setItem("ag_members", JSON.stringify(MEMBERS)); adNote.textContent = "บันทึกแล้ว (เฉพาะเบราว์เซอร์เครื่องนี้)"; }
    catch (err) { adNote.textContent = "บันทึกไม่สำเร็จ รูปอาจใหญ่เกินไปหรือเบราว์เซอร์ปิดการจัดเก็บ"; }
  }
  function renderAdmin() {
    adList.textContent = "";
    MEMBERS.forEach(function (m, i) {
      var li = mk("li", i === editIdx ? "editing" : ""), th = mk("div", "thumb"), who = mk("div", "who"), b = mk("b", null, m.name), sp = mk("span", null, ROLES[m.role].label + " · " + m.title),
          btns = mk("div", "btns"), ed = mk("button", "edit", "แก้ไข"), del = mk("button", "del", "ลบ");
      if (m.img) th.style.backgroundImage = "url(" + m.img + ")";
      var names = ["instagram", "tiktok", "discord"].filter(function (p) { return m.links && m.links[p]; }).map(function (p) { return MPLAT[p]; });
      ed.type = "button"; ed.setAttribute("aria-label", "แก้ไข " + m.name);
      ed.addEventListener("click", function () { startEdit(i); });
      del.type = "button"; del.setAttribute("aria-label", "ลบ " + m.name);
      del.addEventListener("click", function () {
        cancelEdit(); var gone = MEMBERS.splice(i, 1)[0];
        if (sb) { sb.from("members").delete().eq("id", gone.id).then(function (r) { adNote.textContent = r.error ? "ลบไม่สำเร็จ: " + r.error.message : "ลบแล้ว ทุกคนเห็นทันที"; loadMembers(); }); }
        else saveMembers();
        renderMembers(); renderAdmin();
      });
      li.style.animationDelay = (i * 40) + "ms";
      who.appendChild(b); who.appendChild(sp);
      if (names.length) who.appendChild(mk("span", "lk", names.join(" · ")));
      btns.appendChild(ed); btns.appendChild(del);
      li.appendChild(th); li.appendChild(who); li.appendChild(btns); adList.appendChild(li);
    });
    if (!MEMBERS.length) adList.appendChild(mk("li", null, "ยังไม่มีสมาชิก"));
  }
  function startEdit(i) {
    var m = MEMBERS[i]; if (!m) return;
    editIdx = i; adForm.reset(); pendingImg = "";
    adName.value = m.name; adTitleIn.value = m.title;
    var r = adForm.querySelector('input[name="adRoleR"][value="' + m.role + '"]'); if (r) r.checked = true;
    var L = m.links || {}; adIg.value = L.instagram || ""; adTk.value = L.tiktok || ""; adDc.value = L.discord || "";
    adRmImgWrap.hidden = !m.img; adRmImg.checked = false;
    adSecTitle.textContent = "แก้ไขสมาชิก: " + m.name; adSubmit.textContent = "บันทึกการแก้ไข"; adCancel.hidden = false;
    adNote.textContent = "ไม่เลือกรูปใหม่ = ใช้รูปเดิม";
    renderAdmin(); adSecTitle.scrollIntoView({ behavior: "smooth", block: "start" }); adName.focus();
  }
  function cancelEdit() {
    if (editIdx < 0) return;
    editIdx = -1; adForm.reset(); pendingImg = "";
    adRmImgWrap.hidden = true; adRmImg.checked = false;
    adSecTitle.textContent = "เพิ่มสมาชิก"; adSubmit.textContent = "เพิ่มสมาชิก"; adCancel.hidden = true;
    renderAdmin();
  }
  adCancel.addEventListener("click", cancelEdit);
  function readLinks() {
    var out = {}, ok = true;
    [["instagram", adIg], ["tiktok", adTk], ["discord", adDc]].forEach(function (p) {
      var v = p[1].value.trim(); if (!v) return;
      if (!/^https:\/\/[^\s]+\.[^\s]+$/i.test(v)) { ok = false; adNote.textContent = "ลิงก์ " + MPLAT[p[0]] + " ต้องขึ้นต้นด้วย https:// และเป็นลิงก์ที่ถูกต้อง"; p[1].focus(); return; }
      out[p[0]] = v;
    });
    return ok ? out : null;
  }
  function openAdmin() { renderAdmin(); renderAnnAdmin(); document.body.classList.add("aopen"); ad.classList.add("open"); ad.setAttribute("aria-hidden", "false"); adName.focus(); }
  function closeAdmin() { cancelEdit(); document.body.classList.remove("aopen"); ad.classList.remove("open"); ad.setAttribute("aria-hidden", "true"); }
  document.getElementById("adOut").addEventListener("click", function () { authed = false; forgetDevice(); if (sb) sb.auth.signOut(); closeAdmin(); });
  document.getElementById("adReset").addEventListener("click", closeAdmin);
  adPhoto.addEventListener("change", function () {
    pendingImg = ""; var f = adPhoto.files && adPhoto.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var W = 300, H = 440, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
        var r = Math.max(W / im.width, H / im.height), w = im.width * r, h = im.height * r;
        cv.getContext("2d").drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
        pendingImg = cv.toDataURL("image/jpeg", 0.8);
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  });
  function uploadPhoto(dataUrl) {
    return fetch(dataUrl).then(function (r) { return r.blob(); }).then(function (blob) {
      var path = Date.now() + "-" + Math.random().toString(36).slice(2, 8) + ".jpg";
      return sb.storage.from("photos").upload(path, blob, { contentType: "image/jpeg" }).then(function (r) {
        if (r.error) throw r.error;
        return sb.storage.from("photos").getPublicUrl(path).data.publicUrl;
      });
    });
  }
  function sbSave(name, rv, title, links) {
    var editing = editIdx > -1 && MEMBERS[editIdx] ? MEMBERS[editIdx] : null, img = editing ? editing.img : "";
    adSubmit.disabled = true; adNote.textContent = "กำลังบันทึก...";
    (pendingImg ? uploadPhoto(pendingImg) : Promise.resolve(null)).then(function (url) {
      if (url) img = url; else if (editing && adRmImg.checked) img = "";
      var row = { role: rv, name: name, title: title, img: img || "", links: links };
      if (editing) return sb.from("members").update(row).eq("id", editing.id);
      row.sort = MEMBERS.reduce(function (a, m) { return Math.max(a, m.sort || 0); }, 0) + 1;
      return sb.from("members").insert(row);
    }).then(function (r) {
      adSubmit.disabled = false;
      if (r && r.error) { adNote.textContent = "บันทึกไม่สำเร็จ: " + r.error.message; return; }
      if (editing) cancelEdit(); else { pendingImg = ""; adForm.reset(); }
      adNote.textContent = "บันทึกแล้ว ทุกคนเห็นทันที"; loadMembers();
    }).catch(function (e) { adSubmit.disabled = false; adNote.textContent = "บันทึกไม่สำเร็จ: " + ((e && e.message) || e); });
  }
  adForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = adName.value.trim();
    if (!name) { adNote.textContent = "กรอกชื่อสมาชิกก่อน"; adName.focus(); return; }
    var links = readLinks(); if (!links) return;
    var rv = adForm.querySelector('input[name="adRoleR"]:checked').value, title = adTitleIn.value.trim() || ROLES[rv].label.toUpperCase();
    if (sb) { sbSave(name, rv, title, links); return; }
    if (editIdx > -1 && MEMBERS[editIdx]) {
      var m = MEMBERS[editIdx];
      m.name = name; m.role = rv; m.title = title; m.links = links;
      if (pendingImg) m.img = pendingImg; else if (adRmImg.checked) m.img = "";
      cancelEdit();
    } else {
      MEMBERS.push({ role: rv, name: name, title: title, img: pendingImg, links: links });
      pendingImg = ""; adForm.reset();
    }
    saveMembers(); renderMembers(); renderAdmin();
  });

  var PLAT = { instagram: "Instagram", tiktok: "TikTok", discord: "Discord" };
  var LINKS = [];
  try { var sl = JSON.parse(localStorage.getItem("ag_links") || "null"); if (Array.isArray(sl)) LINKS = sl; } catch (err) {}
  var socEl = document.getElementById("socials"), dBtn = document.getElementById("discordBtn"), dDefault = dBtn.getAttribute("href");
  function renderLinks() {
    socEl.textContent = "";
    LINKS.forEach(function (l) {
      var a = mk("a", "soc" + (l.logo ? " logo" : "")); a.href = l.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.title = PLAT[l.platform]; a.setAttribute("aria-label", PLAT[l.platform]);
      if (l.logo) { var im = document.createElement("img"); im.src = l.logo; im.alt = ""; a.appendChild(im); }
      else { a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'; a.appendChild(document.createTextNode(PLAT[l.platform])); }
      socEl.appendChild(a);
    });
    var d = LINKS.filter(function (l) { return l.platform === "discord"; })[0];
    dBtn.href = d ? d.url : dDefault;
  }
  renderLinks();
  if (sb) {
    loadMembers();
    sb.channel("members-live").on("postgres_changes", { event: "*", schema: "public", table: "members" }, loadMembers).subscribe();
  }

  // ---- Announcements: shown on every visit until expires_at ----
  var ANNS = [], annShown = false;
  var annOv = document.getElementById("annOv"), annBody = document.getElementById("annBody"), annClose = document.getElementById("annClose"),
      anForm = document.getElementById("anForm"), anTitle = document.getElementById("anTitle"), anText = document.getElementById("anText"),
      anPhoto = document.getElementById("anPhoto"), anExp = document.getElementById("anExp"), anNote = document.getElementById("anNote"),
      anList = document.getElementById("anList"), anImg = "";
  if (!sb) { try { var sa = JSON.parse(localStorage.getItem("ag_anns") || "null"); if (Array.isArray(sa)) ANNS = sa; } catch (err) {} }

  function defExp() {
    var d = new Date(Date.now() + 7 * 864e5); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  }
  anExp.value = defExp();

  function annActive() {
    var now = Date.now();
    return ANNS.filter(function (a) { return new Date(a.expires_at).getTime() > now; });
  }
  function showAnn() {
    var list = annActive().slice(0, 1); if (!list.length) return;
    annBody.textContent = "";
    list.forEach(function (a) {
      var box = mk("article", "annitem");
      if (a.title) box.appendChild(mk("h3", null, a.title));
      if (a.body) box.appendChild(mk("p", null, a.body));
      if (a.img) { var im = document.createElement("img"); im.src = a.img; im.alt = a.title || "ประกาศ"; box.appendChild(im); }
      annBody.appendChild(box);
    });
    annOv.classList.add("open"); annOv.setAttribute("aria-hidden", "false"); annClose.focus();
  }
  function closeAnn() { annOv.classList.remove("open"); annOv.setAttribute("aria-hidden", "true"); }
  annClose.addEventListener("click", closeAnn);
  annOv.addEventListener("click", function (e) { if (e.target === annOv) closeAnn(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && annOv.classList.contains("open")) closeAnn(); });

  function saveAnns() {
    try { localStorage.setItem("ag_anns", JSON.stringify(ANNS)); anNote.textContent = "บันทึกแล้ว (เฉพาะเบราว์เซอร์เครื่องนี้)"; }
    catch (err) { anNote.textContent = "บันทึกไม่สำเร็จ รูปอาจใหญ่เกินไป"; }
  }
  function renderAnnAdmin() {
    anList.textContent = "";
    ANNS.forEach(function (a, i) {
      var exp = new Date(a.expires_at), dead = exp.getTime() <= Date.now();
      var li = mk("li"), th = mk("div", "thumb"), who = mk("div", "who"), del = mk("button", "del", "ลบ");
      if (a.img) th.style.backgroundImage = "url(" + a.img + ")";
      who.appendChild(mk("b", null, a.title || "(ไม่มีหัวข้อ)"));
      who.appendChild(mk("span", null, (dead ? "หมดอายุแล้ว · " : "แสดงถึง ") + exp.toLocaleString("th-TH")));
      del.type = "button"; del.setAttribute("aria-label", "ลบประกาศ");
      del.addEventListener("click", function () {
        if (sb) {
          sb.from("announcements").delete().eq("id", a.id).then(function (r) {
            anNote.textContent = r.error ? "ลบไม่สำเร็จ: " + r.error.message : "ลบแล้ว";
            loadAnns(false);
          });
        } else { ANNS.splice(i, 1); saveAnns(); renderAnnAdmin(); }
      });
      li.appendChild(th); li.appendChild(who); li.appendChild(del); anList.appendChild(li);
    });
    if (!ANNS.length) anList.appendChild(mk("li", null, "ยังไม่มีประกาศ"));
  }
  function loadAnns(first) {
    if (!sb) { if (first) showAnn(); return; }
    sb.from("announcements").select("*").order("created_at", { ascending: false }).then(function (r) {
      if (!r.error) ANNS = r.data || [];
      if (first && !annShown) { annShown = true; showAnn(); }
      if (ad.classList.contains("open")) renderAnnAdmin();
    });
  }

  anPhoto.addEventListener("change", function () {
    anImg = ""; var f = anPhoto.files && anPhoto.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var maxW = 900, r = Math.min(1, maxW / im.width), cv = document.createElement("canvas");
        cv.width = Math.round(im.width * r); cv.height = Math.round(im.height * r);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        anImg = cv.toDataURL("image/jpeg", 0.82);
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  });

  anForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var title = anTitle.value.trim(), body = anText.value.trim(), exp = new Date(anExp.value);
    if (!title && !body && !anImg) { anNote.textContent = "ใส่หัวข้อ ข้อความ หรือรูปอย่างน้อยหนึ่งอย่าง"; return; }
    if (!anExp.value || isNaN(exp.getTime()) || exp.getTime() <= Date.now()) { anNote.textContent = "เลือกวันหมดอายุที่ยังไม่ถึง (ในอนาคต)"; anExp.focus(); return; }
    var iso = exp.toISOString();
    function done() { anImg = ""; anForm.reset(); anExp.value = defExp(); }
    if (sb) {
      var btn = anForm.querySelector(".go"); btn.disabled = true; anNote.textContent = "กำลังบันทึก...";
      (anImg ? uploadPhoto(anImg) : Promise.resolve("")).then(function (url) {
        return sb.from("announcements").insert({ title: title, body: body, img: url || "", expires_at: iso }).select("id").single();
      }).then(function (r) {
        if (r && r.error) { btn.disabled = false; anNote.textContent = "บันทึกไม่สำเร็จ: " + r.error.message; return; }
        return sb.from("announcements").delete().neq("id", r.data.id).then(function () {
          btn.disabled = false;
          done(); anNote.textContent = "โพสต์แล้ว (แทนที่ประกาศเดิม) ทุกคนเห็นทันที"; loadAnns(false);
        });
      }).catch(function (err) { btn.disabled = false; anNote.textContent = "บันทึกไม่สำเร็จ: " + ((err && err.message) || err); });
      return;
    }
    ANNS = [{ id: Date.now(), title: title, body: body, img: anImg, expires_at: iso }];
    done(); saveAnns(); renderAnnAdmin();
  });

  loadAnns(true);
  if (sb) sb.channel("anns-live").on("postgres_changes", { event: "*", schema: "public", table: "announcements" }, function () { loadAnns(false); }).subscribe();

  // Snow falling straight down from the top
  var c = document.getElementById("snow"), x = c.getContext("2d"), W, H, dpr, flakes = [], raf = 0;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = c.clientWidth; H = c.clientHeight;
    c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(160, W * H / 9000));
    while (flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function make(anywhere) {
    return { x: Math.random() * W, y: anywhere ? Math.random() * H : -10,
             r: Math.random() * 2.2 + .6, v: Math.random() * 0.9 + .4, o: Math.random() * .5 + .4 };
  }
  function draw() {
    x.clearRect(0, 0, W, H);
    for (var k = 0; k < flakes.length; k++) {
      var f = flakes[k];
      f.y += f.v * (f.r * .6 + .5);
      if (f.y > H + 10) { flakes[k] = make(false); flakes[k].x = Math.random() * W; continue; }
      x.globalAlpha = f.o; x.fillStyle = "#fff";
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.2832); x.fill();
    }
    x.globalAlpha = 1;
    raf = reduce ? 0 : requestAnimationFrame(draw);
  }
  function startSnow() {
    cancelAnimationFrame(raf);
    flakes.length = 0; size(); draw();
  }
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) cancelAnimationFrame(raf); else startSnow();
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted) startSnow(); });
  startSnow();
})();
</script>
</body>
</html>
