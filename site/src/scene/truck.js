import * as THREE from 'three'

// Lighter rendering on phones and low-core devices.
export const LOW = typeof window !== 'undefined' && (window.matchMedia('(max-width: 800px)').matches || (navigator.hardwareConcurrency || 8) <= 4)
export const DPR = () => Math.min(window.devicePixelRatio, LOW ? 1.25 : 1.75)
export const SHADOW = (n) => (LOW ? n / 2 : n)

export const YELLOW = 0xf5f80b

export const PALETTES = {
  dark: {
    bg: 0x0e0e10, ground: 0x141417, grid1: 0x26262b, grid2: 0x1b1b1f, road: 0x222226,
    building: 0x222227, roof: 0x2e2e34, quay: 0x1b1b1f, water: 0x0f151a, crane: 0x3a3a42,
    boxes: [0x2a2a2e, 0x34343b, 0x222226, 0x3e3e46, 0x2a2a2e, 0x4a4a52, YELLOW, 0x222226, 0x34343b],
    hemi: 0.6, sun: 1.6,
  },
  light: {
    bg: 0xf4f4ef, ground: 0xe9e9e3, grid1: 0xd5d5cd, grid2: 0xdfdfd8, road: 0xcacac2,
    building: 0xffffff, roof: 0xe2e2db, quay: 0xd8d8d0, water: 0xb9d0da, crane: 0x2a2a2e,
    boxes: [0x2a2a2e, 0xffffff, 0x9a9a94, 0xe4e4de, 0x3b3b42, 0xffffff, YELLOW, 0xb8b8b1, 0x2a2a2e],
    hemi: 1.05, sun: 1.9,
  },
}

const texCache = {}
export function chevronTexture(theme = 'light') {
  if (texCache[theme]) return texCache[theme]
  const inv = theme === 'dark'
  const c = document.createElement('canvas')
  c.width = 1024; c.height = 256
  const g = c.getContext('2d')
  g.fillStyle = inv ? '#efefea' : '#131315'; g.fillRect(0, 0, 1024, 256)
  const chev = (x, color) => {
    g.fillStyle = color
    g.beginPath()
    g.moveTo(x, 0); g.lineTo(x + 90, 0); g.lineTo(x + 190, 128)
    g.lineTo(x + 90, 256); g.lineTo(x, 256); g.lineTo(x + 100, 128)
    g.closePath(); g.fill()
  }
  const ink = inv ? '#141416' : '#f2f2f2'
  chev(560, inv ? '#141416' : '#f5f80b'); chev(680, ink); chev(800, ink)
  g.fillStyle = ink
  g.font = '900 92px "TT Hoves Pro", Arial Black, sans-serif'
  g.fillText('MMB', 120, 160)
  const tex = (texCache[theme] = new THREE.CanvasTexture(c))
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o })

/** A detailed MMB tractor-trailer. Length runs along +Z (cab at the front). */
export function buildTruck({ wheels = true, theme = 'light', container = true } = {}) {
  const inv = theme === 'dark'
  const t = chevronTexture(theme)
  const truck = new THREE.Group()
  const add = (geo, mat, x, y, z, cast = true) => {
    const m = new THREE.Mesh(geo, mat)
    m.position.set(x, y, z); m.castShadow = cast
    truck.add(m); return m
  }
  const side = new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 })
  const body = std(inv ? 0xecece7 : 0x141416, { roughness: 0.6 })
  const steel = std(0x8a8a90, { metalness: 0.7, roughness: 0.3 })
  const dark = std(inv ? 0x55555b : 0x0c0c0d)
  const black = std(inv ? 0xf4f4f0 : 0x101012, { roughness: 0.35, metalness: inv ? 0.1 : 0.4 })
  const yellow = new THREE.MeshBasicMaterial({ color: YELLOW })

  if (container) {
    const box = buildContainer(theme)
    box.position.set(0, 2.15, -1.4)
    truck.add(box)
  }
  const red = new THREE.MeshBasicMaterial({ color: 0xff3b2f })
  ;[-0.95, 0.95].forEach((x) => add(new THREE.BoxGeometry(0.4, 0.18, 0.06), red, x, 0.75, -5.6, false))

  // Chassis, side skirts, bumper
  add(new THREE.BoxGeometry(2.0, 0.4, 11.2), dark, 0, 0.75, 0.4)
  ;[-1.15, 1.15].forEach((x) => {
    add(new THREE.BoxGeometry(0.06, 0.5, 4.2), yellow, x, 0.75, -0.6, false)
    // fuel tank
    const tank = add(new THREE.CylinderGeometry(0.38, 0.38, 1.3, 14), steel, x * 0.98, 0.85, 2.6)
    tank.rotation.x = Math.PI / 2
  })

  // Cab: lower body, upper sleeper, windshield, grille, lights, mirrors, exhaust
  add(new THREE.BoxGeometry(2.4, 1.5, 2.3), black, 0, 1.55, 4.25)
  add(new THREE.BoxGeometry(2.4, 1.35, 1.7), black, 0, 2.95, 3.95)
  add(new THREE.BoxGeometry(2.42, 0.22, 0.8), yellow, 0, 3.72, 4.3, false) // roof visor
  const glass = std(0x1d2b38, { roughness: 0.05, metalness: 0.9 })
  const ws = add(new THREE.BoxGeometry(2.15, 1.0, 0.08), glass, 0, 2.85, 4.85, false)
  ws.rotation.x = -0.12
  ;[-1.21, 1.21].forEach((x) => add(new THREE.BoxGeometry(0.04, 0.75, 1.1), glass, x, 2.85, 4.2, false))
  for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(1.4, 0.07, 0.05), steel, 0, 1.15 + i * 0.16, 5.42, false)
  add(new THREE.BoxGeometry(2.5, 0.35, 0.3), steel, 0, 0.62, 5.45) // bumper
  const head = new THREE.MeshBasicMaterial({ color: 0xfffbe0 })
  ;[-0.9, 0.9].forEach((x) => add(new THREE.BoxGeometry(0.42, 0.22, 0.06), head, x, 1.12, 5.42, false))
  ;[-1.45, 1.45].forEach((x) => {
    add(new THREE.BoxGeometry(0.08, 0.06, 0.4), steel, x * 0.92, 2.9, 4.8, false)
    add(new THREE.BoxGeometry(0.1, 0.55, 0.22), black, x, 2.75, 5.0, false)
    add(new THREE.BoxGeometry(0.05, 0.9, 0.05), steel, x * 0.83, 2.1, 3.0, false) // grab rail
  })
  add(new THREE.CylinderGeometry(0.1, 0.1, 2.0, 10), steel, 1.08, 3.0, 3.15) // exhaust stack
  add(new THREE.BoxGeometry(0.5, 0.25, 0.7), dark, -0.9, 0.35, 3.6, false) // step

  const wheelList = []
  if (wheels) {
    const wg = new THREE.CylinderGeometry(0.58, 0.58, 0.5, 22)
    const wm = std(0x0a0a0a, { roughness: 0.9 })
    const hubG = new THREE.CylinderGeometry(0.28, 0.28, 0.52, 10)
    const nut = new THREE.BoxGeometry(0.53, 0.1, 0.1)
    ;[-4.6, -3.4, 0.4, 1.6, 4.5].forEach((z) => {
      ;[-1.1, 1.1].forEach((x) => {
        const w = new THREE.Group()
        w.add(new THREE.Mesh(wg, wm), new THREE.Mesh(hubG, steel))
        const n = new THREE.Mesh(nut, yellow); w.add(n)
        w.rotation.z = Math.PI / 2
        w.position.set(x, 0.58, z)
        w.children[0].castShadow = true
        truck.add(w)
        wheelList.push(w)
      })
      // mudguard
      add(new THREE.BoxGeometry(2.55, 0.08, 1.3), dark, 0, 1.22, z, false)
    })
  }
  truck.userData.wheels = wheelList
  return truck
}

/** MMB 40ft container on its own. Length along Z, centred at origin. */
export function buildContainer(theme = 'light', len = 8.6) {
  const h = len / 2
  const inv = theme === 'dark'
  const g = new THREE.Group()
  const t = chevronTexture(theme)
  const side = new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 })
  const tf = t.clone()
  tf.wrapS = THREE.RepeatWrapping; tf.repeat.x = -1; tf.offset.x = 1; tf.needsUpdate = true
  const sideF = new THREE.MeshStandardMaterial({ map: tf, roughness: 0.55 })
  const body = std(inv ? 0xecece7 : 0x141416, { roughness: 0.6 })
  const steel = std(0x8a8a90, { metalness: 0.7, roughness: 0.3 })
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m }
  const box = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, len), [side, sideF, body, std(inv ? 0xdcdcd6 : 0x1b1b1e), body, body])
  box.castShadow = true
  g.add(box)
  const rib = new THREE.BoxGeometry(2.5, 2.62, 0.06)
  for (let z = -h + 0.2; z <= h - 0.2; z += 0.55) add(rib, body, 0, 0, z)
  const post = new THREE.BoxGeometry(0.16, 2.7, 0.16)
  ;[[-1.22, -h - 0.02], [1.22, -h - 0.02], [-1.22, h + 0.02], [1.22, h + 0.02]].forEach(([x, z]) => add(post, steel, x, 0, z))
  add(new THREE.BoxGeometry(2.45, 0.08, len + 0.1), steel, 0, 1.33, 0)
  ;[-0.5, 0.5].forEach((x) => add(new THREE.BoxGeometry(0.06, 2.4, 0.06), steel, x, 0, -h - 0.04))
  return g
}
