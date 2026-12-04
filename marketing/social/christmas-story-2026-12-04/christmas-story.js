// A Very Norwich Christmas Story (2026-12-04), mid-run, in the look of the
// 21 Nov announcement carousel (marketing/social/christmas-announcement-2026-11-21
// on the christmas-walking-tour-research branch; generator also in the
// tour-social-posts skill). Three frames at 1080 x 1920:
//  1. Cover: "New for Christmas" pill (page hero), tour name, the walks still
//     to come read from the booking app on 2026-12-04, "Spaces available".
//     Lower half left for a countdown sticker.
//  2. Holly's Christmas card in its envelope, as on the tour page.
//  3. "Who tried to cancel Christmas?" with the 1647 notice; lower half left
//     for the link sticker.
// Dates are a same-day snapshot: re-check the booking app before posting.
// node christmas-story.js "<repo>/public" "<html out dir>"
const fs = require("fs"), path = require("path");
const [,, pub, outDir] = process.argv;
const img = p => "file:///" + path.join(pub, p).split(path.sep).join("/");
const stk = JSON.parse(fs.readFileSync(path.join(outDir, "stickers.json"), "utf8"));
const RED = "#B92B2B", GREEN = "#1E5B3A", GOLD = "#FFE7A8", CREAM = "#FFF8F0", INK = "#1A1A1A";

// Christmas walks in the booking app on 2026-12-04 (all well under 30 booked).
const WALKS = ["Sat 5 Dec, 2pm", "Thu 10 Dec, 6pm", "Fri 11 Dec, 6pm", "Sat 12 Dec, 2pm", "Thu 17 Dec, 6pm", "Sat 19 Dec, 2pm"];

const head = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&family=UnifrakturMaguntia&family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=Caveat:wght@700&family=Lora:ital,wght@0,400;0,600;0,700;1,400&display=block">
<style>
*{box-sizing:border-box;margin:0}
html,body{width:1080px;height:1920px;overflow:hidden;background:#FCFAF8}
.f{position:relative;width:1080px;height:1920px;overflow:hidden;color:${INK};font-family:Lora,Georgia,serif;display:flex;flex-direction:column;padding:90px}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.sh{position:absolute;inset:0}
.snow{position:absolute;inset:0;opacity:.55;background-image:radial-gradient(3px 3px at 30px 40px,#fff 50%,transparent),radial-gradient(2px 2px at 130px 110px,#fff 50%,transparent),radial-gradient(4px 4px at 230px 30px,#fff 50%,transparent),radial-gradient(2px 2px at 310px 170px,#fff 50%,transparent);background-size:340px 230px}
.f>*:not(.bg):not(.sh):not(.snow):not(.stk){position:relative}
.lead{font:600 64px/1.08 Lora,serif}
.x{font-family:'Mountains of Christmas',cursive;font-weight:700;line-height:.95}
.g{display:flex;flex-direction:column}
.stk{position:absolute;z-index:3;filter:drop-shadow(0 6px 8px rgba(60,40,20,.4))}
.stk svg{width:100%;height:100%;overflow:visible}
</style></head><body>`;
const S = (k, css) => `<div class="stk" style="${css}">${stk[k]}</div>`;

// 1. Cover
const cover = `<div class="f" style="align-items:center;text-align:center;padding-top:250px">
 <div class="bg" style="background-image:url('${img("images/tour/cathedral-west-front-wide.jpg")}');background-position:40% 40%"></div><div class="sh" style="background:linear-gradient(to bottom,rgba(18,22,20,.9) 15%,rgba(18,22,20,.6) 52%,rgba(18,22,20,.35) 75%,rgba(18,22,20,.7) 100%)"></div><div class="snow"></div>
 <div class="g" style="gap:30px;align-items:center">
  <div class="x" style="font-size:74px;color:#fff;background:${RED};padding:14px 40px 18px;border-radius:999px">New for Christmas</div>
  <div class="g" style="align-items:center"><div class="lead" style="color:#fff;font-size:92px">A very Norwich</div><div class="x" style="font-size:200px;color:#F26457">Christmas.</div></div>
  <div style="display:grid;grid-template-columns:auto auto;column-gap:70px;row-gap:16px;margin-top:6px;text-align:left">
   ${WALKS.map(w => `<div class="lead" style="font-size:44px;color:#fff">${w}</div>`).join("")}
  </div>
  <div class="x" style="font-size:70px;color:${GOLD};margin-top:8px">Spaces available</div>
 </div></div>`;

// 2. Holly's Christmas card in its envelope (Tom 2026-11-22)
const card = `<div style="position:relative;width:560px;height:760px;transform:scale(1.1);transform-origin:top center">
  <div style="position:absolute;left:0;right:0;bottom:0;height:52%;border-radius:5px;background:linear-gradient(180deg,#9b1f1f,#7a1515);box-shadow:0 34px 60px -20px rgba(0,0,0,.6)"></div>
  <div style="position:absolute;left:0;right:0;bottom:52%;height:22%;background:linear-gradient(180deg,#efe3cc,#e2d1b1);clip-path:polygon(0 100%,50% 0,100% 100%)"></div>
  <div style="position:absolute;left:9%;right:9%;top:0;background:#FFFDF7;padding:70px 20px 20px;transform:rotate(-3deg);box-shadow:0 14px 30px -10px rgba(0,0,0,.45)">
   <div style="position:absolute;left:0;right:0;top:16px;text-align:center;font:700 40px/1 Caveat,cursive;color:#3a2410">Merry Christmas, from Holly x</div>
   <div style="aspect-ratio:4/5;background:url('${img("images/tour/holly-chantry-place-lights-story.jpg")}') 48% 54%/175%"></div></div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:40%;border-radius:0 0 5px 5px;background:linear-gradient(180deg,#b52a2a,#8f1d1d);clip-path:polygon(0 0,50% 38%,100% 0,100% 100%,0 100%)"></div>
  <div style="position:absolute;left:0;right:0;bottom:16%;text-align:center;font-family:'Mountains of Christmas',cursive;font-weight:700;font-size:42px;color:#F5EBDA">@historyhollydays</div>
  <div style="position:absolute;right:38px;bottom:34px;width:64px;height:78px;transform:rotate(8deg);border:3px dashed rgba(245,235,218,.7);background:#1E5B3A"></div></div>`;
const holly = `<div class="f" style="background:${GREEN};align-items:center;justify-content:center;gap:90px;padding:250px 60px 360px"><div class="snow" style="opacity:.3"></div>
 <div style="display:flex;align-items:baseline;gap:18px"><span class="lead" style="color:${CREAM};font-size:72px">Your guide,</span><span class="x" style="font-size:112px;color:${GOLD}">Holly.</span></div>
 ${card}
 <div class="lead" style="color:${CREAM};font-size:40px;font-weight:400;font-style:italic;text-align:center;max-width:820px">Tells the lesser-known Norwich stories.</div></div>`;

// 3. Closing: the 1647 broadside (Tom 2026-11-21), question top left
const notice = `<div style="position:relative;width:470px;transform:rotate(-5deg);filter:drop-shadow(0 18px 22px rgba(0,0,0,.55))">
 <div style="position:relative;padding:34px 34px 46px;color:#2a1a0c;text-align:center;
   background:
     radial-gradient(circle at 18% 22%,rgba(120,70,20,.22) 0 6px,transparent 7px),
     radial-gradient(circle at 78% 64%,rgba(120,70,20,.18) 0 9px,transparent 10px),
     radial-gradient(circle at 62% 14%,rgba(120,70,20,.16) 0 4px,transparent 5px),
     radial-gradient(circle at 30% 82%,rgba(120,70,20,.2) 0 5px,transparent 6px),
     repeating-linear-gradient(0deg,rgba(90,60,20,.05) 0 2px,transparent 2px 7px),
     radial-gradient(ellipse at 50% 45%,#efe0bd 0,#e2cc9c 55%,#b8935a 100%);
   clip-path:polygon(0 2%,6% 0,22% 1%,40% 0,61% 1%,83% 0,100% 2%,99% 30%,100% 58%,99% 92%,94% 96%,86% 93%,79% 99%,70% 95%,61% 100%,50% 96%,41% 99%,31% 94%,22% 100%,12% 95%,4% 98%,0 93%,1% 61%,0 33%)">
  <div style="border:3px double rgba(42,26,12,.85);padding:20px 16px 18px;text-shadow:0 0 1px rgba(42,26,12,.6)">
   <div style="font:400 23px/1.1 'IM Fell English SC',serif;letter-spacing:.06em">By the Lords and Commons</div>
   <div style="height:2px;background:rgba(42,26,12,.8);margin:10px 40px"></div>
   <div style="font:400 82px/1 'UnifrakturMaguntia',serif;margin-top:4px">Chriſtmas</div>
   <div style="font:400 50px/1 'IM Fell English SC',serif;letter-spacing:.08em;margin-top:6px">Cancelled</div>
   <div style="font:italic 400 27px/1.2 'IM Fell English',serif;margin-top:12px">By Order of Parliament</div>
   <div style="height:2px;background:rgba(42,26,12,.8);margin:12px 60px 8px"></div>
   <div style="font:400 24px/1 'IM Fell English',serif;letter-spacing:.08em">Anno Dom. 1647</div>
  </div>
 </div>
 <span style="position:absolute;top:-10px;left:50%;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#d8d0c0,#6a5a40 60%,#2a2018);box-shadow:0 3px 4px rgba(0,0,0,.6)"></span>
</div>`;
const closing = `<div class="f" style="justify-content:flex-start;padding-top:260px"><div class="bg" style="background-image:url('${img("images/tour/guide-talk-st-peter-mancroft.jpg")}')"></div><div class="sh" style="background:linear-gradient(to bottom,rgba(18,22,20,.92) 12%,rgba(18,22,20,.4) 45%,rgba(18,22,20,.15) 70%,rgba(18,22,20,.55) 100%)"></div><div class="snow" style="opacity:.35"></div>
  ${S("bell", "width:180px;height:200px;right:100px;top:230px;transform:rotate(10deg)")}
  <div class="x" style="font-size:136px;color:#fff;max-width:760px">Who tried to cancel Christmas?</div>
  <div class="lead" style="font-size:46px;font-weight:400;font-style:italic;color:${CREAM};margin-top:26px">And how did Norwich take it?</div>
  <div style="position:absolute;right:80px;top:820px;transform:scale(.9);transform-origin:top right">${notice}</div></div>`;

const pages = { "story-1": cover, "story-2": holly, "story-3": closing };
for (const [k, body] of Object.entries(pages)) fs.writeFileSync(path.join(outDir, k + ".html"), head + body + "</body></html>");
console.log(Object.keys(pages).join(" "));
