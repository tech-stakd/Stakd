import * as THREE from 'three';

export interface LayerTextureBundle {
  topMaps: THREE.CanvasTexture[];
  brushedBump: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  let seed = 8191;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let y = 0; y < 256; y++) {
    const shade = 112 + Math.floor(rand() * 32);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 256, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.NoColorSpace;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(11, 13, 16, 0.82)');
  grad.addColorStop(0.5, 'rgba(11, 13, 16, 0.34)');
  grad.addColorStop(1, 'rgba(11, 13, 16, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Etched architectural interface texture strictly in:
 * Obsidian (#0B0D10), Titanium (#1C222B), Graphite (#303740),
 * Steel Blue (#3D5A80), Metallic Silver (#8895A5), Platinum (#B8C2CC).
 */
function createEtchedPlateTexture(
  variant: 'seo' | 'webapp' | 'mobile' | 'website',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 512;
  const h = 336;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Anodized Titanium -> Obsidian tonal wash
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#303740');
  bg.addColorStop(0.5, '#1C222B');
  bg.addColorStop(1, '#0B0D10');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Precision architectural hairlines
  ctx.strokeStyle = 'rgba(136, 149, 165, 0.09)';
  ctx.lineWidth = 1;
  for (let x = 48; x < w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 48; y < h; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Outer etched registration frame
  ctx.strokeStyle = 'rgba(136, 149, 165, 0.28)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 18, 18, w - 36, h - 36, 6);
  ctx.stroke();

  // Registration tick marks at corners
  ctx.strokeStyle = 'rgba(184, 194, 204, 0.32)';
  ctx.lineWidth = 1.25;
  const marks: [number, number, number, number][] = [
    [28, 30, 38, 30], [28, 30, 28, 40],
    [w - 28, 30, w - 38, 30], [w - 28, 30, w - 28, 40],
    [28, h - 30, 38, h - 30], [28, h - 30, 28, h - 40],
    [w - 28, h - 30, w - 38, h - 30], [w - 28, h - 30, w - 28, h - 40],
  ];
  for (const [x1, y1, x2, y2] of marks) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Editorial plate header line
  ctx.strokeStyle = 'rgba(136, 149, 165, 0.22)';
  ctx.beginPath();
  ctx.moveTo(36, 60);
  ctx.lineTo(w - 36, 60);
  ctx.stroke();

  const labels: Record<typeof variant, [string, string]> = {
    website: ['01', 'WEBSITE SYSTEMS'],
    mobile: ['02', 'MOBILE ARCHITECTURE'],
    webapp: ['03', 'WEB APPLICATIONS'],
    seo: ['04', 'SEARCH VISIBILITY'],
  };
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(184, 194, 204, 0.94)';
  ctx.fillText(labels[variant][0], 36, 48);
  ctx.fillStyle = 'rgba(136, 149, 165, 0.85)';
  ctx.fillText(labels[variant][1], 66, 48);

  if (variant === 'website') {
    ctx.fillStyle = 'rgba(184, 194, 204, 0.92)';
    drawRoundedRect(ctx, 36, 86, 198, 14, 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(136, 149, 165, 0.42)';
    drawRoundedRect(ctx, 36, 114, 168, 6, 2);
    ctx.fill();
    drawRoundedRect(ctx, 36, 128, 132, 6, 2);
    ctx.fill();
    // Minimal Steel Blue primary button accent
    ctx.fillStyle = '#3D5A80';
    drawRoundedRect(ctx, 36, 152, 82, 22, 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(136, 149, 165, 0.3)';
    ctx.fillStyle = 'rgba(48, 55, 64, 0.5)';
    drawRoundedRect(ctx, 266, 84, 210, 126, 4);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(136, 149, 165, 0.2)';
    ctx.beginPath();
    ctx.moveTo(266, 210);
    ctx.lineTo(476, 84);
    ctx.stroke();

    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = 'rgba(136, 149, 165, 0.2)';
      ctx.fillStyle = 'rgba(28, 34, 43, 0.72)';
      drawRoundedRect(ctx, 36 + i * 150, 232, 138, 64, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(184, 194, 204, 0.65)';
      ctx.fillRect(50 + i * 150, 248, 54, 4);
      ctx.fillStyle = 'rgba(136, 149, 165, 0.28)';
      ctx.fillRect(50 + i * 150, 262, 102, 4);
      ctx.fillRect(50 + i * 150, 274, 84, 4);
    }
  } else if (variant === 'mobile') {
    const xs = [90, 206, 322];
    xs.forEach((fx, idx) => {
      const fy = idx === 1 ? 76 : 94;
      const fh = idx === 1 ? 216 : 186;
      ctx.fillStyle = idx === 1 ? 'rgba(48, 55, 64, 0.6)' : 'rgba(28, 34, 43, 0.65)';
      drawRoundedRect(ctx, fx, fy, 100, fh, 12);
      ctx.fill();
      ctx.strokeStyle = idx === 1 ? 'rgba(184, 194, 204, 0.42)' : 'rgba(136, 149, 165, 0.24)';
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.fillStyle = 'rgba(184, 194, 204, 0.72)';
      ctx.fillRect(fx + 14, fy + 24, 48, 5);
      ctx.fillStyle = 'rgba(11, 13, 16, 0.45)';
      drawRoundedRect(ctx, fx + 12, fy + 42, 76, 48, 4);
      ctx.fill();
      ctx.fillStyle = idx === 1 ? '#3D5A80' : 'rgba(136, 149, 165, 0.32)';
      ctx.fillRect(fx + 12, fy + 106, 76, 6);
      ctx.fillStyle = 'rgba(136, 149, 165, 0.24)';
      ctx.fillRect(fx + 12, fy + 124, 58, 5);
      ctx.fillRect(fx + 12, fy + 138, 66, 5);
    });
  } else if (variant === 'webapp') {
    ctx.fillStyle = 'rgba(28, 34, 43, 0.75)';
    drawRoundedRect(ctx, 36, 80, 92, 214, 4);
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i === 1 ? '#3D5A80' : 'rgba(136, 149, 165, 0.26)';
      ctx.fillRect(50, 102 + i * 26, 64, 5);
    }

    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = 'rgba(48, 55, 64, 0.48)';
      ctx.strokeStyle = 'rgba(136, 149, 165, 0.2)';
      drawRoundedRect(ctx, 144 + i * 114, 80, 104, 52, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(184, 194, 204, 0.8)';
      ctx.fillRect(156 + i * 114, 96, 44, 8);
      ctx.fillStyle = 'rgba(136, 149, 165, 0.28)';
      ctx.fillRect(156 + i * 114, 112, 68, 4);
    }

    ctx.fillStyle = 'rgba(28, 34, 43, 0.65)';
    drawRoundedRect(ctx, 144, 148, 332, 92, 4);
    ctx.fill();
    ctx.strokeStyle = '#3D5A80';
    ctx.lineWidth = 2.25;
    ctx.beginPath();
    ctx.moveTo(160, 218);
    ctx.bezierCurveTo(220, 206, 260, 182, 312, 186);
    ctx.bezierCurveTo(364, 190, 404, 166, 460, 162);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(136, 149, 165, 0.22)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(144, 258 + i * 18);
      ctx.lineTo(476, 258 + i * 18);
      ctx.stroke();
    }
  } else {
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = 'rgba(136, 149, 165, 0.2)';
      ctx.fillStyle = 'rgba(28, 34, 43, 0.72)';
      drawRoundedRect(ctx, 36, 82 + i * 70, 286, 56, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = i === 0 ? '#3D5A80' : 'rgba(136, 149, 165, 0.42)';
      ctx.fillRect(50, 96 + i * 70, 118, 5);
      ctx.fillStyle = 'rgba(184, 194, 204, 0.78)';
      ctx.fillRect(50, 110 + i * 70, 214, 7);
      ctx.fillStyle = 'rgba(136, 149, 165, 0.26)';
      ctx.fillRect(50, 124 + i * 70, 240, 4);
    }

    ctx.fillStyle = 'rgba(28, 34, 43, 0.72)';
    drawRoundedRect(ctx, 340, 82, 136, 196, 4);
    ctx.fill();
    const bars = [42, 64, 86, 118, 152];
    bars.forEach((bh, idx) => {
      const bx = 358 + idx * 21;
      const by = 262 - bh;
      ctx.fillStyle =
        idx === 4 ? '#3D5A80' : `rgba(136, 149, 165, ${0.22 + idx * 0.08})`;
      ctx.fillRect(bx, by, 12, bh);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  return texture;
}

export function createSculptureTextures(maxAnisotropy: number): LayerTextureBundle {
  const topMaps = [
    createEtchedPlateTexture('seo', maxAnisotropy),
    createEtchedPlateTexture('webapp', maxAnisotropy),
    createEtchedPlateTexture('mobile', maxAnisotropy),
    createEtchedPlateTexture('website', maxAnisotropy),
  ];
  const brushedBump = createBrushedMetalTexture();
  const contactShadow = createContactShadowTexture();

  return {
    topMaps,
    brushedBump,
    contactShadow,
    dispose: () => {
      topMaps.forEach((t) => t.dispose());
      brushedBump.dispose();
      contactShadow.dispose();
    },
  };
}
