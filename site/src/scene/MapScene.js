import * as THREE from 'three'
import { YELLOW, LOW, DPR, SHADOW } from './truck'

// lon/lat → world. North is -z.
const K = 2
const P = (lon, lat) => new THREE.Vector3((lon - 30.5) * K, 0, -(lat - 27) * K)

// Simplified Egypt outline (lon, lat), including the Gulf of Suez cut.
const OUTLINE = [
  [25, 22], [31.4, 22], [36.9, 22], [35.6, 23.9], [35.2, 24.4], [34.3, 26.1], [33.6, 27.3], [32.7, 28.9], [32.4, 29.6],
  [32.6, 29.95], [33.25, 28.8], [33.75, 28.3], [34.25, 27.75], [34.4, 28.3], [34.9, 29.5], [34.22, 31.32], [33.5, 31.1],
  [32.6, 31.05], [32.3, 31.3], [31.8, 31.52], [31.0, 31.58], [30.4, 31.47], [29.9, 31.22], [28.9, 30.85], [27.2, 31.35],
  [25.15, 31.65], [25, 31.6],
]
// Same order as content.coverage.places. kind: port | zone | border | abroad | soon
export const CITIES = [
  { ll: [29.86, 31.17], kind: 'port' }, // Alexandria & El Dekheila
  { ll: [32.32, 31.25], kind: 'port' }, // Port Said East & West
  { ll: [31.81, 31.42], kind: 'port' }, // Damietta
  { ll: [32.36, 29.6], kind: 'port' }, // Sokhna
  { ll: [33.94, 26.74], kind: 'port' }, // Safaga
  { ll: [34.66, 29.03], kind: 'border' }, // Nuweiba – Aqaba
  { ll: [25.18, 31.52], kind: 'soon' }, // Salloum (soon)
  { ll: [35.69, 27.35], kind: 'abroad' }, // Duba, KSA
  { ll: [31.24, 30.05], kind: 'zone' }, // Cairo
  { ll: [30.93, 29.97], kind: 'zone' }, // 6th of October
  { ll: [31.75, 30.3], kind: 'zone' }, // 10th of Ramadan
]
// [from, to, soon?]
const ROUTES = [[0, 9], [0, 8], [1, 10], [2, 10], [3, 8], [3, 9], [4, 8], [4, 7], [8, 5], [0, 6, true]]
const LAND_H = 0.5

export class MapScene {
  constructor(canvas, { theme = 'light', onFrame } = {}) {
    const dark = theme === 'dark'
    this.onFrame = onFrame
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }))
    r.setPixelRatio(DPR())
    r.shadowMap.enabled = true
    const s = (this.scene = new THREE.Scene())
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.05, 300)
    this.home = { pos: new THREE.Vector3(1.5, 30, 15), look: new THREE.Vector3(1.5, 0, -1) }
    this.cam = { pos: this.home.pos.clone(), look: this.home.look.clone() }
    this.goal = this.home
    s.add(new THREE.HemisphereLight(0xffffff, dark ? 0x1a1a1a : 0xcfcfc6, dark ? 0.7 : 1.05))
    const sun = new THREE.DirectionalLight(0xffffff, dark ? 1.4 : 2)
    sun.position.set(-8, 20, 10); sun.castShadow = true
    sun.shadow.mapSize.set(SHADOW(2048), SHADOW(2048))
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 })
    s.add(sun)

    // Land
    const shape = new THREE.Shape(OUTLINE.map(([lo, la]) => { const v = P(lo, la); return new THREE.Vector2(v.x, -v.z) }))
    const geo = new THREE.ExtrudeGeometry(shape, { depth: LAND_H, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2 })
    geo.rotateX(-Math.PI / 2)
    const land = new THREE.Mesh(geo, [
      new THREE.MeshStandardMaterial({ color: dark ? 0x2a2b30 : 0xf1f0ea, roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ color: dark ? 0x17181b : 0xc9c8c0, roughness: 0.9 }),
    ])
    land.castShadow = land.receiveShadow = true
    s.add(land)
    // Nile
    const nile = new THREE.CatmullRomCurve3([[31.4, 22], [32.9, 24.1], [32.7, 25.7], [31.9, 26.6], [30.9, 28.1], [31.2, 30.05], [30.6, 31.45]].map(([lo, la]) => P(lo, la).setY(LAND_H + 0.02)))
    const nileM = new THREE.Mesh(new THREE.TubeGeometry(nile, 120, 0.06, 6), new THREE.MeshBasicMaterial({ color: dark ? 0x4a6a8a : 0x9db6cc }))
    nileM.scale.y = 0.2; nileM.position.y = (LAND_H + 0.02) * 0.8
    s.add(nileM)
    // Saudi coast sliver around Duba
    const ksa = new THREE.Shape([[35.3, 26.2], [37.5, 26.2], [37.5, 29.4], [34.95, 29.4], [35.1, 28.4], [35.6, 27.4]].map(([lo, la]) => { const v = P(lo, la); return new THREE.Vector2(v.x, -v.z) }))
    const kg = new THREE.ExtrudeGeometry(ksa, { depth: LAND_H * 0.8, bevelEnabled: false }); kg.rotateX(-Math.PI / 2)
    const ksaM = new THREE.Mesh(kg, new THREE.MeshStandardMaterial({ color: dark ? 0x222327 : 0xe4e3dc, roughness: 0.9 }))
    ksaM.receiveShadow = true; s.add(ksaM)
    // Sea floor
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: dark ? 0x101114 : 0xe2e3e6, roughness: 1 }))
    sea.rotation.x = -Math.PI / 2; sea.position.y = -0.15; sea.receiveShadow = true
    s.add(sea)

    // Cities: pins + tiny street grids revealed on zoom
    const top = LAND_H + 0.12
    const pinM = new THREE.MeshStandardMaterial({ color: dark ? 0xf2f2ee : 0x111111, roughness: 0.4 })
    const blockM = new THREE.MeshStandardMaterial({ color: dark ? 0x3a3b42 : 0xdedcd3, roughness: 0.8, transparent: true })
    const roadM = new THREE.MeshBasicMaterial({ color: dark ? 0x0c0c0e : 0x8c8c90, transparent: true })
    this.blockM = blockM; this.roadM = roadM
    this.cities = CITIES.map((c, i) => {
      const p = P(...c.ll).setY(top)
      const g = new THREE.Group(); g.position.copy(p); s.add(g)
      const box = c.kind === 'port'
      const geo = box ? new THREE.BoxGeometry(0.34, 0.34, 0.34) : c.kind === 'zone' ? new THREE.CylinderGeometry(0.17, 0.17, 0.34, 20) : new THREE.OctahedronGeometry(0.22)
      const mat = c.kind === 'zone' ? pinM : c.kind === 'soon' ? new THREE.MeshStandardMaterial({ color: 0x9a9a9e }) : new THREE.MeshStandardMaterial({ color: YELLOW })
      const pin = new THREE.Mesh(geo, mat)
      pin.position.y = 0.6; pin.userData.city = i; pin.castShadow = true
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 6), pinM); stem.position.y = 0.22
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 32), new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, side: THREE.DoubleSide }))
      halo.rotation.x = -Math.PI / 2; halo.position.y = 0.01
      g.add(pin, stem, halo)
      // streets
      const streets = new THREE.Group()
      const rnd = mulberry(i + 7)
      for (let a = -3; a <= 3; a++) {
        const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.004, 0.014), roadM); h1.position.set(0, 0.002, a * 0.085); streets.add(h1)
        const v1 = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.004, 0.6), roadM); v1.position.set(a * 0.085, 0.002, 0); streets.add(v1)
      }
      for (let x = -3; x < 3; x++) for (let z = -3; z < 3; z++) {
        if ((x === -1 || x === 0) && (z === -1 || z === 0)) continue
        const hh = 0.015 + rnd() * (c.kind === 'zone' ? 0.07 : 0.03)
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, hh, 0.06), blockM)
        b.position.set((x + 0.5) * 0.085, hh / 2, (z + 0.5) * 0.085); b.castShadow = true; streets.add(b)
      }
      g.add(streets)
      return { g, pin, halo, p }
    })
    this.pins = this.cities.map((c) => c.pin)

    // Routes + trucks
    const glow = new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: dark ? 0.35 : 0.5, depthWrite: false, blending: dark ? THREE.AdditiveBlending : THREE.NormalBlending })
    const core = new THREE.MeshBasicMaterial({ color: YELLOW })
    const soonM = new THREE.MeshBasicMaterial({ color: dark ? 0x55565c : 0xa9a9ad })
    const truckM = new THREE.MeshStandardMaterial({ color: dark ? 0xf2f2ee : 0x111111, roughness: 0.5 })
    const boxM = new THREE.MeshStandardMaterial({ color: YELLOW, roughness: 0.5 })
    this.trucks = []
    ROUTES.forEach(([a, b, soon], ri) => {
      const A = this.cities[a].p, B = this.cities[b].p
      const mid = A.clone().lerp(B, 0.5); mid.y = top + 0.05
      const n = new THREE.Vector3(-(B.z - A.z), 0, B.x - A.x).normalize().multiplyScalar(A.distanceTo(B) * 0.12 * (ri % 2 ? 1 : -1))
      mid.add(n)
      const curve = new THREE.QuadraticBezierCurve3(A.clone().setY(top + 0.02), mid, B.clone().setY(top + 0.02))
      s.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.035, 6), soon ? soonM : core))
      if (soon) return
      s.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.075, 8), glow))
      for (let k = 0; k < 2; k++) {
        const t = new THREE.Group()
        const cab = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), truckM); cab.position.set(0, 0.07, 0.13)
        const box = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.22), boxM); box.position.set(0, 0.08, -0.04)
        t.add(cab, box); t.scale.setScalar(1.3); s.add(t)
        this.trucks.push({ t, curve, u: (k * 0.5 + ri * 0.13) % 1, speed: 0.035 + (ri % 3) * 0.008, dir: k ? -1 : 1 })
      }
    })

    this.ray = new THREE.Raycaster()
    this.clock = new THREE.Clock()
    this.v = new THREE.Vector3()
    this.focused = -1
    this.onClick = (e) => {
      const rc = canvas.getBoundingClientRect()
      this.ray.setFromCamera({ x: ((e.clientX - rc.left) / rc.width) * 2 - 1, y: -((e.clientY - rc.top) / rc.height) * 2 + 1 }, this.camera)
      const hit = this.ray.intersectObjects(this.pins)[0]
      if (hit) this.onPick?.(hit.object.userData.city)
    }
    canvas.addEventListener('click', this.onClick)
    this.resize = this.resize.bind(this)
    this.ro = new ResizeObserver(this.resize); this.ro.observe(canvas)
    this.visible = true
    this.io = new IntersectionObserver(([en]) => { this.visible = en.isIntersecting })
    this.io.observe(canvas)
    this.resize()
    this.loop = this.loop.bind(this)
    this.raf = requestAnimationFrame(this.loop)
  }

  focus(i) {
    this.focused = i
    if (i < 0) { this.goal = this.home; return }
    const p = this.cities[i].p
    this.goal = { pos: p.clone().add(new THREE.Vector3(0.25, 0.9, 1.0)), look: p.clone() }
  }

  resize() {
    const c = this.renderer.domElement
    const w = c.clientWidth, h = c.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    // fit the whole country on narrow screens
    this.home.pos.set(1.5, w / h < 1 ? 40 : 30, w / h < 1 ? 18 : 15)
    this.camera.updateProjectionMatrix()
  }

  loop() {
    this.raf = requestAnimationFrame(this.loop)
    if (!this.visible) return
    const dt = Math.min(this.clock.getDelta(), 0.05)
    const time = this.clock.elapsedTime
    const k = 1 - Math.pow(0.02, dt)
    this.cam.pos.lerp(this.goal.pos, k); this.cam.look.lerp(this.goal.look, k)
    this.camera.position.copy(this.cam.pos); this.camera.lookAt(this.cam.look)
    // street detail fades in as the camera comes close
    const near = THREE.MathUtils.clamp((8 - this.cam.pos.y) / 5, 0, 1)
    this.blockM.opacity = near; this.roadM.opacity = near * 0.9
    this.blockM.visible = this.roadM.visible = near > 0.01
    if (!this.reduced) {
      for (const tr of this.trucks) {
        tr.u = (tr.u + tr.speed * dt * tr.dir + 1) % 1
        const pt = tr.curve.getPointAt(tr.u)
        const tg = tr.curve.getTangentAt(tr.u).multiplyScalar(tr.dir)
        tr.t.position.copy(pt)
        tr.t.rotation.y = Math.atan2(tg.x, tg.z)
      }
      const ps = THREE.MathUtils.clamp(this.cam.pos.y / 14, 0.18, 1)
      this.cities.forEach((c, i) => {
        c.g.children[0].scale.setScalar(ps); c.g.children[0].position.y = 0.6 * ps; c.g.children[1].scale.set(1, ps, 1); c.g.children[1].position.y = 0.22 * ps
        const ph = (time * 0.6 + i * 0.3) % 1
        c.halo.scale.setScalar((1 + ph * 2.2) * ps); c.halo.material.opacity = (1 - ph) * 0.8
        c.pin.rotation.y = time * 0.8
      })
    }
    this.renderer.render(this.scene, this.camera)
    if (this.onFrame) {
      const c = this.renderer.domElement
      this.onFrame(this.cities.map((ct) => {
        this.v.copy(ct.p); this.v.y += 0.95 * THREE.MathUtils.clamp(this.cam.pos.y / 14, 0.18, 1); this.v.project(this.camera)
        return [(this.v.x + 1) / 2 * c.clientWidth, (1 - this.v.y) / 2 * c.clientHeight, this.v.z < 1]
      }))
    }
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    this.ro.disconnect(); this.io.disconnect()
    this.renderer.domElement.removeEventListener('click', this.onClick)
    this.scene.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => m.dispose()) })
    this.renderer.dispose()
  }
}

function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
