'use strict';
const tau = Math.PI * 2;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Typeset the label once. Spacing follows the width of each character on the rim.
function makeLabel(info) {
  const label = document.createElement('canvas');
  label.width = label.height = 440;
  const ctx = label.getContext('2d');
  ctx.scale(2, 2);
  ctx.translate(110, 110);
  ctx.fillStyle=info.ink;
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.font='14px Georgia, serif';
  ctx.fillText(info.mark,0,-64,122);
  ctx.font='bold 7.6px Arial, sans-serif';
  ctx.fillText(info.byline.toUpperCase(),0,-48,130);
  ctx.font='bold 6.6px Arial, sans-serif';
  if (info.imprint === 'Deutsche Grammophon') {
    ctx.save();
    ctx.fillStyle = '#f6d858';
    ctx.fillRect(-34,55,68,17);
    ctx.strokeStyle = '#625319';
    ctx.lineWidth = .65;
    ctx.strokeRect(-33,56,66,15);
    ctx.fillStyle = '#282317';
    ctx.font = 'bold 6.9px Georgia, serif';
    ctx.fillText(info.imprint,0,64,61);
    ctx.restore();
  } else {
    ctx.fillRect(-10,55,20,.7);
    if (info.imprint === 'Berliner Philharmoniker Recordings') {
      ctx.fillText('BERLINER PHILHARMONIKER',0,65,90);
      ctx.fillText('RECORDINGS',0,73,72);
    } else {
      ctx.fillText(info.imprint.toUpperCase(),0,66,86);
    }
  }

  const radius = 97;
  const text = Array.from(info.ring + '   /   ');
  ctx.font = '7px Arial, sans-serif';
  const widths = text.map(ch => ctx.measureText(ch).width);
  const length = widths.reduce((a, b) => a + b, 0);
  const factor = Math.min(1, Math.PI * radius * .89 / length);
  const tracking = (Math.PI * radius - length * factor) / text.length;
  for (let copy = 0; copy < 2; copy++) {
    text.forEach((ch, index) => {
      const half = (widths[index] * factor + tracking) / (2 * radius);
      ctx.rotate(half);
      ctx.fillText(ch, 0, -radius, widths[index] * factor + .02);
      ctx.rotate(half);
    });
  }
  return label;
}

// The disc and its reflections are drawn separately from the original cover.
function renderAlbum(ctx, picture, info, state) {
  const {open, angle, light} = state;
  const split = .22 + .78 * open;
  const cdX = 230 + 83 * split, caseX = 230 - 80 * split;
  const r = 121 - 8 * split;
  const s = 117.3 - 3 * split;
  const y = 137;
  function paint(stops, gradient) {
    for (const [position, color] of stops) gradient.addColorStop(position, color);
    return gradient;
  }
  function circle(rad, fill, stroke, width = .7) {
    ctx.beginPath();
    ctx.arc(0,0,rad,0,tau);
    if (fill) {ctx.fillStyle = fill; ctx.fill();}
    if (stroke) {ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke();}
  }
  function rounded(x,y,w,h,rad) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x,y,w,h,rad);
    else ctx.rect(x,y,w,h);
  }
  function shadow(strength, blur, offset) {
    ctx.shadowColor='rgba(17,26,36,' + strength + ')';
    ctx.shadowOffsetY=offset*ctx.canvas.width/460;
    ctx.shadowBlur=blur*ctx.canvas.width/460;
  }
  function spectrum(t) {
    if (!ctx.createConicGradient) return '#dbe2e7';
    const colors = ['#c3cbd0','#fff','#afb9c4','#dee8ec','#bdcbe0','#cfcae7','#f3e2d8','#f8f1b5','#cce1dd','#d0dcf1','#f6f8fb','#c5c9ce','#8a98a5','#c3cbd0'];
    const grad = ctx.createConicGradient(t,0,0);
    for (let half=0;half<2;half++) colors.forEach((c,i)=>grad.addColorStop((i/(colors.length-1)+half)/2,c));
    return grad;
  }
  function hub() {
    circle(25,'#eeeeee38','#333c485a',.85);
    circle(23.4,spectrum(.15),'#ffffffba');
    circle(21.4,'#b3bbc1ac','#52607187');
    circle(19.3,'#dde1e3d6','#fefefe');
    circle(17.3,spectrum(1.5),'#818892');
    circle(15,paint([[0,'#c9cdd0'],[.14,'#f3f5f7'],[.32,'#fff'],[1,'#fff']],ctx.createLinearGradient(0,-15,0,15)),'#7e858c',.85);
  }
  ctx.save();
  ctx.clearRect(0,0,460,280);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.save();
  ctx.translate(cdX,y);
  ctx.save();
  shadow(.19,16,7);
  circle(r,'#c2cbd3');
  ctx.restore();
  circle(r,spectrum(.12 + light*.38),'#9099a2');
  circle(r-1.7,null,'#ffffffba');
  circle(r-3.3,null,'#525d7077',.5);
  const sheen=paint([[0,'#ffffff0c'],[.27,info.tint+'98'],[.47,info.tint+'7b'],[.68,info.tint+'a0'],[1,info.tint+'35']],ctx.createRadialGradient(0,0,0,0,0,r));
  circle(r-4,sheen);
  circle(r-6,null,'#ffffff8e',.8);
  circle(r-9,null,'#28354552',.52);
  circle(31,null,'#3436384d',.6);
  ctx.save();
  ctx.rotate(angle-.48);
  ctx.drawImage(info.label, -110, -110, 220, 220);
  ctx.restore();
  hub();
  ctx.restore();
  ctx.save();
  ctx.translate(caseX,y - 1.3*open);
  const rad = 1.9;
  ctx.save();
  shadow(.19,14,7);
  rounded(-s-6,-s-1,2*s+8,2*s+4,rad+1);
  ctx.fillStyle='#d8dadc';
  ctx.fill();
  ctx.strokeStyle='#747b8199';ctx.stroke();
  ctx.restore();
  ctx.save();
  rounded(-s,-s,2*s,2*s,rad);
  ctx.clip();
  ctx.drawImage(picture,-s,-s,2*s,2*s);
  const x = light*106-60;
  const glass=paint([[0,'#ffffff00'],[.28,'#ffffff00'],[.48,'#ffffff22'],[.54,'#ffffff05'],[.59,'#ffffff12'],[.83,'#ffffff00'],[1,'#ffffff00']],ctx.createLinearGradient(x-116,-60,x+116,36));
  ctx.fillStyle=glass;
  ctx.fillRect(-s,-s,s*2,s*2);
  ctx.restore();
  ctx.strokeStyle='rgba(53,63,76,.28)';
  ctx.lineWidth=.8;
  ctx.stroke();
  ctx.save();
  const d=s+1;
  const left = -s-9;
  const h=2*d;
  const hinge=paint([[0,'#84919a'],[.14,'#ebeef1'],[.23,'#b4bcc0'],[.46,'#f5f6f7'],[.67,'#a4aab3'],[.90,'#e8eef4'],[1,'#676f74']],ctx.createLinearGradient(left,0,-s,0));
  ctx.fillStyle=hinge;ctx.fillRect(left,-d,9,h);
  ctx.fillStyle='#41495672';
  for(let i=1;i<h;i+=2.2)ctx.fillRect(left+1,i-d,7,.75);
  ctx.fillStyle='#ffffff80';
  ctx.fillRect(-s+2,-s,.8,2*s);
  ctx.fillRect(-s,-s+1,2*s,.8);
  ctx.fillStyle='#41495270';
  ctx.fillRect(s-1,-s,1,2*s);
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

const clamp = n => Math.min(1, Math.max(0, n));
const smooth = t => t * t * t * (10 + t * (-15 + 6 * t));
let current = null;
let intro, closeIntro;

function select(next) {
  clearTimeout(intro);
  clearTimeout(closeIntro);
  if (current === next) return;

  const previous = current;
  current = next;
  if (previous) {
    previous.link.classList.remove('active');
    previous.schedule();
  }
  if (next) {
    next.link.classList.add('active');
    next.schedule();
  }
}

function createCard(link) {
  const canvas = link.querySelector('canvas');
  const image = link.querySelector('img');
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const scale = canvas.width / 460;
  ctx.scale(scale, scale);
  const title = link.querySelector('strong').textContent;
  const info = { ...link.dataset, ring: (title + '   ·   ' + link.dataset.byline).toUpperCase() };
  const card = { link, schedule, pointer: 0 };
  let loaded = false, frame = 0, last = 0, lastPaint = 0;
  let angle = 0, open = 0, light = 0;
  let touch = false;

  function render() {
    renderAlbum(ctx, image, info, { open: smooth(open), angle, light });
  }

  function loop(now) {
    frame = 0;
    const dt = last ? Math.min(50, now - last) : 16;
    last = now;
    const target = current === card ? 1 : 0;
    if (reduced.matches) {
      open = target;
      light = 0;
      render();
      last = 0;
      return;
    }

    open = clamp(open + dt * (target ? 1/720 : -1/575));
    light += (card.pointer - light) * Math.min(1, dt / 110);
    angle = (angle + dt / 1700 * smooth(open)) % tau;
    const moving = open !== target || Math.abs(light - card.pointer) > .002;
    if (now - lastPaint >= 24 || (!moving && !target)) {
      render();
      lastPaint = now;
    }
    if (moving || target) schedule();
    else last = 0;
  }

  function schedule() {
    if (loaded && !frame) frame = requestAnimationFrame(loop);
  }

  function ready() {
    if (!image.naturalWidth) return;
    info.label = makeLabel(info);
    render();
    loaded = true;
    image.hidden = true;
    canvas.hidden = false;
    if (current === card) schedule();
  }
  if (image.complete) ready();
  else image.addEventListener('load', ready, { once: true });

  link.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') select(card);
  });
  link.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const bounds = link.getBoundingClientRect();
    card.pointer = 2 * (event.clientX - bounds.left) / bounds.width - 1;
    select(card);
  });
  link.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    card.pointer = 0;
    if (current === card) select(null);
  });
  link.addEventListener('pointerdown', event => {
    touch = event.pointerType === 'touch' || event.pointerType === 'pen';
  });
  link.addEventListener('focus', () => {
    if (!touch && link.matches(':focus-visible')) select(card);
  });
  link.addEventListener('blur', () => {
    if (current === card) select(null);
  });
  link.addEventListener('click', event => {
    // The second tap follows the native album link. Mouse and keyboard open it directly.
    if (event.detail && touch && current !== card && loaded) {
      event.preventDefault();
      select(card);
    }
    touch = false;
  });
  return card;
}

const cards = [...document.querySelectorAll('.record')].map(createCard).filter(Boolean);
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('.record')) select(null);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') select(null);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) select(null);
});
reduced.addEventListener?.('change', () => {
  if (current) current.schedule();
});

let introduced = false;
function introduce() {
  const first = cards[0];
  if (!first || !first.link.getClientRects().length) {
    select(null);
    return;
  }
  if (introduced || reduced.matches || !matchMedia('(hover: hover)').matches) return;
  introduced = true;
  intro = setTimeout(() => {
    if (!current && !document.hidden) {
      select(first);
      closeIntro = setTimeout(() => select(null), 2400);
    }
  }, 800);
}
introduce();
window.addEventListener('hashchange', introduce);
