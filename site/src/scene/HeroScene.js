import * as THREE from 'three'
import { PALETTES, YELLOW, buildTruck, buildContainer, LOW, DPR, SHADOW } from './truck'

/**
 * "One container's journey" hero. Scroll progress (0..1) drives a single story:
 *  A 0.00–0.25  port gantry lifts the MMB container off the ship onto an MMB truck
 *  B 0.25–0.50  truck drives out; GPS beacon + insurance shield switch on
 *  C 0.50–0.75  arrives at the factory dock on SLA time
 *  D 0.75–1.00  factory crane unloads, delivered check, truck heads back
 */
const PORT_X = -40, FACT_X = 40, OFF = -1.4 // container offset from truck origin (local z)
const clamp01 = (v) => Math.max(0, Math.min(1, v))
const seg = (p, a, b) => clamp01((p - a) / (b - a))
const ease = (t) => t * t * (3 - 2 * t)
const lerp = (a, b, t) => a + (b - a) * t

export class HeroScene {
  constructor(canvas, { onTruck, onTag, rtl = true, theme = 'light' } = {}) {
    this.rtl = rtl
    this.theme = theme
    this.pal = PALETTES[theme]
    this.canvas = canvas
    this.onTruck = onTruck
    this.onTag = onTag
    this.progress = 0
    this.shown = 0
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true }))
    r.setPixelRatio(DPR())
    r.shadowMap.enabled = true
    r.shadowMap.type = LOW ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap
    r.setClearColor(this.pal.bg)

    const s = (this.scene = new THREE.Scene())
    s.fog = new THREE.Fog(this.pal.bg, 80, 160)
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400)
    this.camOffset = new THREE.Vector3(40, 42, 40)
    this.camTarget = new THREE.Vector3(PORT_X, 0, 4)

    s.add(new THREE.HemisphereLight(0xffffff, theme === 'dark' ? 0x1a1a1a : 0xbdbdb5, this.pal.hemi))
    const sun = (this.sun = new THREE.DirectionalLight(0xffffff, this.pal.sun))
    sun.castShadow = true
    sun.shadow.mapSize.set(SHADOW(2048), SHADOW(2048))
    Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45 })
    s.add(sun, sun.target)

    this.build()
    this.raycaster = new THREE.Raycaster()
    this.pointer = new THREE.Vector2(9, 9)
    this.clock = new THREE.Clock()
    this._v = new THREE.Vector3()

    this._onResize = () => this.resize()
    this._onMove = (e) => this.move(e)
    this._onClick = (e) => this.click(e)
    window.addEventListener('resize', this._onResize)
    canvas.addEventListener('pointermove', this._onMove)
    canvas.addEventListener('click', this._onClick)
    this.resize()
    this.loop = this.loop.bind(this)
    this.visible = true
    this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting })
    this.io.observe(canvas)
    this.raf = requestAnimationFrame(this.loop)
  }

  mat(c, o = {}) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o }) }

  box(w, h, d, color, x, y, z, { cast = true, parent = this.scene, o } = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.mat(color, o))
    m.position.set(x, y, z)
    m.castShadow = cast; m.receiveShadow = true
    parent.add(m)
    return m
  }

  /** Gantry crane straddling the road; boom runs along Z. Returns movable parts. */
  crane(x, zMin, zMax, color) {
    const P = this.pal, g = new THREE.Group()
    ;[[-4.5, zMin + 2], [4.5, zMin + 2], [-4.5, 6], [4.5, 6]].forEach(([dx, z]) => this.box(0.7, 17, 0.7, P.crane, dx, 8.5, z, { parent: g }))
    ;[zMin + 2, 6].forEach((z) => this.box(9.7, 0.8, 0.8, P.crane, 0, 16.6, z, { parent: g }))
    ;[-4.5, 4.5].forEach((dx) => this.box(0.9, 1.1, zMax - zMin, color, dx, 17.4, (zMin + zMax) / 2, { parent: g }))
    this.box(2.4, 2, 3, P.crane, 0, 18.6, 6, { parent: g }) // machinery house
    const trolley = this.box(9.4, 0.8, 2.2, 0x1a1a1c, 0, 16.6, 0, { parent: g })
    const spreader = this.box(2.6, 0.35, 8.8, color, 0, 10, 0, { parent: g })
    const cables = new THREE.Group()
    ;[-3.5, 3.5].forEach((dz) => {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), this.mat(0x333333))
      c.position.z = dz
      cables.add(c)
    })
    g.add(cables)
    g.position.x = x
    this.scene.add(g)
    return { g, trolley, spreader, cables }
  }

  setCrane(c, z, y) {
    c.trolley.position.z = z
    c.spreader.position.set(0, y + 1.5, z)
    const len = 16.2 - (y + 1.7)
    c.cables.position.set(0, (16.2 + y + 1.7) / 2, z)
    c.cables.children.forEach((k) => { k.scale.y = Math.max(0.1, len) })
  }

  build() {
    const s = this.scene, P = this.pal, light = this.theme === 'light'

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), this.mat(P.ground))
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    s.add(ground)
    const grid = new THREE.GridHelper(400, 100, P.grid1, P.grid2)
    grid.position.y = 0.01
    s.add(grid)

    // Road along X with lane dashes, kerbs and street lights
    this.box(170, 0.06, 7, P.road, 0, 0.03, 0, { cast: false })
    ;[-3.6, 3.6].forEach((z) => this.box(170, 0.18, 0.25, light ? 0xffffff : 0x34343a, 0, 0.09, z, { cast: false }))
    const dashM = new THREE.MeshBasicMaterial({ color: light ? 0xffffff : YELLOW })
    for (let x = -80; x < 80; x += 4) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(2, 0.07, 0.2), dashM)
      d.position.set(x, 0.07, 0)
      s.add(d)
    }
    for (let x = -24; x <= 24; x += 12) {
      this.box(0.25, 6, 0.25, P.crane, x, 3, -4.6)
      this.box(1.6, 0.2, 0.4, P.crane, x, 6, -4)
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(1, 0.1, 0.3), new THREE.MeshBasicMaterial({ color: YELLOW }))
      bulb.position.set(x, 5.88, -3.7)
      s.add(bulb)
    }

    // ---- Port: quay, water, ship, stacks, gantry
    this.box(46, 0.8, 14, P.quay, PORT_X, -0.3, 10, { cast: false })
    const water = new THREE.Mesh(new THREE.PlaneGeometry(140, 60), new THREE.MeshStandardMaterial({ color: P.water, roughness: 0.2, metalness: 0.3 }))
    water.rotation.x = -Math.PI / 2; water.position.set(PORT_X, -0.2, 46)
    s.add(water)
    this.ship = new THREE.Group()
    this.box(46, 3.2, 10, 0x1c1c20, 0, 1.4, 0, { parent: this.ship })
    this.box(46, 0.4, 10, 0xb33a2c, 0, -0.1, 0, { parent: this.ship, cast: false })
    this.box(7, 7, 8, light ? 0xffffff : 0x2a2a30, -18, 6.5, 0, { parent: this.ship })
    this.box(7.2, 0.6, 8.2, YELLOW, -18, 8.6, 0, { parent: this.ship })
    const cg = new THREE.BoxGeometry(8.6, 2.6, 2.4)
    for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) for (let h = 0; h < 2; h++) {
      if (i === 1 && k === 1 && h === 0) continue // our container's slot
      const b = new THREE.Mesh(cg, this.mat(P.boxes[(i * 5 + k * 3 + h) % P.boxes.length], { roughness: 0.7 }))
      b.position.set(-10 + i * 9.2, 4.3 + h * 2.62, -2.8 + k * 2.8)
      b.castShadow = true
      this.ship.add(b)
    }
    this.ship.position.set(PORT_X, 0.4, 19)
    s.add(this.ship)
    // yard stacks behind the road
    for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) {
      const h = 1 + ((i + k * 2) % 3)
      for (let y = 0; y < h; y++) this.box(8.6, 2.6, 2.4, P.boxes[(i * 3 + k + y) % P.boxes.length], PORT_X - 16 + i * 9.4, 1.3 + y * 2.62, -9 - k * 2.8)
    }
    this.portCrane = this.crane(PORT_X, -4, 26, YELLOW)

    // ---- Factory: hall, sawtooth roof, chimney, dock pad, own gantry
    const FZ = -20
    this.box(30, 9, 14, P.building, FACT_X + 4, 4.5, FZ - 6)
    for (let k = 0; k < 7; k++) {
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0, 2, 14, 3), this.mat(P.roof))
      roof.rotation.set(Math.PI / 2, Math.PI / 2, 0)
      roof.position.set(FACT_X - 8 + k * 4, 9.8, FZ - 6)
      roof.castShadow = true
      s.add(roof)
    }
    this.box(30.1, 0.6, 14.1, YELLOW, FACT_X + 4, 8.2, FZ - 6, { cast: false })
    this.box(1.4, 18, 1.4, P.crane, FACT_X + 16, 9, FZ - 10)
    this.box(1.5, 0.6, 1.5, YELLOW, FACT_X + 16, 16, FZ - 10, { cast: false })
    this.box(12, 0.2, 10, light ? 0xd5d5cc : 0x232327, FACT_X, 0.1, -12, { cast: false }) // dock pad
    this.factCrane = this.crane(FACT_X, -16, 2, P.crane)

    // Check ring on the dock pad (delivered)
    this.done = new THREE.Mesh(new THREE.RingGeometry(5.6, 6.4, 48), new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0, side: THREE.DoubleSide }))
    this.done.rotation.x = -Math.PI / 2
    this.done.position.set(FACT_X, 0.25, -12)
    s.add(this.done)

    // Scenery
    const treeM = this.mat(light ? 0x9fae8a : 0x26302a)
    for (let i = 0; i < 34; i++) {
      const x = -70 + ((i * 37) % 140), z = i % 2 ? -14 - ((i * 7) % 14) : 7 + ((i * 11) % 8)
      if ((x < -12 && z > 0) || (Math.abs(x - FACT_X) < 20 && z < -4) || Math.abs(x - PORT_X) < 22) continue
      const t = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.2, 6), treeM)
      t.position.set(x, 1.6, z); t.castShadow = true
      s.add(t)
    }
    for (let i = 0; i < 10; i++) {
      const h = 2 + ((i * 13) % 6)
      this.box(5, h, 5, P.building, -14 + i * 6.4, h / 2, -22 - (i % 3) * 7)
    }

    // ---- The hero: one truck, one container
    this.truck = buildTruck({ theme: this.theme, container: false })
    this.hit = new THREE.Mesh(new THREE.BoxGeometry(4, 5, 13), new THREE.MeshBasicMaterial({ visible: false }))
    this.hit.position.set(0, 2.2, 0.4)
    this.truck.add(this.hit)
    this.truck.rotation.y = Math.PI / 2
    s.add(this.truck)
    this.container = buildContainer(this.theme)
    this.container.rotation.y = Math.PI / 2
    s.add(this.container)

    // GPS beacon: pin + ground pulse + signal beam
    this.gps = new THREE.Group()
    const yM = new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true })
    const pin = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.6, 16), yM)
    pin.rotation.x = Math.PI; pin.position.y = 7.2
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.9, 20, 14), yM)
    head.position.y = 8.3
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 20, 6), new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0.5 }))
    beam.position.y = 19
    this.pulse = new THREE.Mesh(new THREE.RingGeometry(3, 3.4, 48), new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, side: THREE.DoubleSide }))
    this.pulse.rotation.x = -Math.PI / 2; this.pulse.position.y = 0.2
    this.gps.add(pin, head, beam, this.pulse)
    this.gpsMats = [yM, beam.material, this.pulse.material]
    s.add(this.gps)

    // Insurance shield: soft dome + wire cage
    this.shield = new THREE.Group()
    const dome = new THREE.Mesh(new THREE.SphereGeometry(8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: YELLOW, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }))
    const cage = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(8, 1)), new THREE.LineBasicMaterial({ color: light ? 0x111111 : YELLOW, transparent: true, opacity: 0 }))
    cage.scale.y = 0.6
    this.shield.add(dome, cage)
    this.shieldMats = [dome.material, cage.material]
    s.add(this.shield)
  }

  setProgress(p) { this.progress = clamp01(p) }
  select() {}

  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    const aspect = w / h
    const size = w < 700 ? 30 : 22
    const shift = w < 900 ? 0 : size * aspect * 0.42 * (this.rtl ? 1 : -1)
    const sy = w < 700 ? size * 0.42 : 0 // mobile: push the action into the lower half, under the copy
    Object.assign(this.camera, { left: -size * aspect + shift, right: size * aspect + shift, top: size + sy, bottom: -size + sy })
    this.camera.updateProjectionMatrix()
    this.mobile = w < 700
  }

  ndc(e) {
    const r = this.canvas.getBoundingClientRect()
    this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
  }
  pick() {
    this.raycaster.setFromCamera(this.pointer, this.camera)
    return this.raycaster.intersectObject(this.hit, false).length > 0
  }
  move(e) {
    this.ndc(e)
    this.canvas.style.cursor = this.pick() ? 'pointer' : 'default'
  }
  click(e) {
    this.ndc(e)
    if (this.pick()) this.onTruck?.(0)
  }

  /** Pure function of progress -> world state. */
  pose(p) {
    const tPort = PORT_X - OFF, tFact = FACT_X - OFF
    let tx = tPort, heading = Math.PI / 2
    if (p > 0.25) tx = lerp(tPort, 2, ease(seg(p, 0.27, 0.5)))
    if (p > 0.5) tx = lerp(2, tFact, ease(seg(p, 0.5, 0.72)))
    if (p > 0.88) {
      heading = lerp(Math.PI / 2, -Math.PI / 2, ease(seg(p, 0.88, 0.93)))
      tx = lerp(tFact, 8, ease(seg(p, 0.9, 1)))
    }
    // Container: ship -> truck (A), riding (B,C), truck -> dock (D)
    const onTruck = new THREE.Vector3(tx + OFF, 2.15, 0)
    let c = onTruck, craneP = null, craneF = null
    if (p < 0.25) {
      const a = seg(p, 0.02, 0.24)
      const shipPos = new THREE.Vector3(PORT_X, 4.7, 21.8)
      const up = ease(seg(a, 0, 0.3)), across = ease(seg(a, 0.3, 0.72)), down = ease(seg(a, 0.72, 1))
      const z = lerp(shipPos.z, 0, across)
      const y = down > 0 ? lerp(11, 2.15, down) : lerp(shipPos.y, 11, up)
      c = new THREE.Vector3(PORT_X, y, z)
      craneP = [z, y]
    } else if (p > 0.75) {
      const d = seg(p, 0.75, 0.87)
      const up = ease(seg(d, 0, 0.3)), across = ease(seg(d, 0.3, 0.7)), down = ease(seg(d, 0.7, 1))
      const z = lerp(0, -12, across)
      const y = down > 0 ? lerp(10, 1.4, down) : lerp(2.15, 10, up)
      c = new THREE.Vector3(FACT_X, y, z)
      craneF = [z, y]
    }
    return { tx, heading, c, craneP, craneF }
  }

  loop() {
    this.raf = requestAnimationFrame(this.loop)
    if (!this.visible || document.hidden) return
    const dt = Math.min(this.clock.getDelta(), 0.05)
    const time = this.clock.elapsedTime
    const k = this.reduced ? 0 : 1
    this.shown += (this.progress - this.shown) * (this.reduced ? 1 : Math.min(1, dt * 6))
    const p = this.shown
    const { tx, heading, c, craneP, craneF } = this.pose(p)

    const dx = tx - this.truck.position.x
    this.truck.position.set(tx, 0, 0)
    this.truck.rotation.y = heading
    this.truck.userData.wheels.forEach((w) => { w.rotation.x += dx * 1.7 * Math.sign(Math.sin(heading)) })
    this.container.position.copy(c)

    this.setCrane(this.portCrane, craneP ? craneP[0] : (p < 0.02 ? 21.8 : 0), craneP ? craneP[1] : (p < 0.02 ? 4.7 : 11))
    this.setCrane(this.factCrane, craneF ? craneF[0] : (p > 0.87 ? -12 : 0), craneF ? craneF[1] : (p > 0.87 ? 10 : 10))
    this.ship.position.y = 0.4 + Math.sin(time * 0.8) * 0.12 * k

    // GPS on from B, shield on B→C, delivered ring in D
    const gpsOn = seg(p, 0.27, 0.34) * (1 - seg(p, 0.86, 0.9))
    this.gps.position.set(tx + OFF * Math.sign(Math.sin(heading)), 0, 0)
    this.gps.position.y = Math.sin(time * 2.4) * 0.25 * k
    this.gpsMats[0].opacity = gpsOn
    this.gpsMats[1].opacity = gpsOn * 0.45
    const ph = (time * 0.8 * k) % 1
    this.pulse.scale.setScalar(1 + ph * 1.8)
    this.pulse.material.opacity = gpsOn * (1 - ph)
    const sh = seg(p, 0.36, 0.44) * (1 - seg(p, 0.68, 0.76))
    this.shield.position.set(tx + OFF, 0, 0)
    this.shield.rotation.y = time * 0.15 * k
    this.shieldMats[0].opacity = sh * 0.1
    this.shieldMats[1].opacity = sh * 0.35
    this.done.material.opacity = seg(p, 0.85, 0.9) * (0.7 + 0.3 * Math.sin(time * 3))

    // Camera follows the action
    const want = this._v.set(p < 0.25 ? PORT_X + 2 : p > 0.75 && p < 0.9 ? FACT_X : tx + OFF, 0, p < 0.25 ? lerp(6, 2, seg(p, 0, 0.25)) : -2)
    this.camTarget.lerp(want, this.reduced ? 1 : Math.min(1, dt * 3))
    this.camera.position.copy(this.camTarget).add(this.camOffset)
    this.camera.lookAt(this.camTarget)
    this.sun.position.copy(this.camTarget).add(new THREE.Vector3(18, 40, 10))
    this.sun.target.position.copy(this.camTarget)

    // Screen position of the tag above the truck
    if (this.onTag) {
      const v = this._v.set(tx + OFF, 11, 0).project(this.camera)
      this.onTag((v.x + 1) / 2 * this.canvas.clientWidth, (1 - v.y) / 2 * this.canvas.clientHeight)
    }
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.io?.disconnect()
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this._onResize)
    this.canvas.removeEventListener('pointermove', this._onMove)
    this.canvas.removeEventListener('click', this._onClick)
    this.renderer.dispose()
  }
}
