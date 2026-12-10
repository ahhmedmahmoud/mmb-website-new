import * as THREE from 'three'
import { PALETTES, YELLOW, buildTruck, LOW, DPR, SHADOW } from './truck'

/** Small 3D stage: one MMB truck on a turntable road segment. Drag to spin. */
export class TruckStage {
  constructor(canvas, { theme = 'light', variant = 0 } = {}) {
    const P = PALETTES[theme]
    this.canvas = canvas
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }))
    r.setPixelRatio(DPR())
    r.shadowMap.enabled = true
    r.shadowMap.type = LOW ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap

    const s = (this.scene = new THREE.Scene())
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200)
    this.camera.position.set(22, 13, 22)
    this.camera.lookAt(0, 1.6, 0)

    s.add(new THREE.HemisphereLight(0xffffff, theme === 'dark' ? 0x222222 : 0xcfcfc6, theme === 'dark' ? 0.8 : 1.1))
    const sun = new THREE.DirectionalLight(0xffffff, 2)
    sun.position.set(12, 20, 8); sun.castShadow = true
    sun.shadow.mapSize.set(SHADOW(1024), SHADOW(1024))
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 })
    s.add(sun)

    this.rig = new THREE.Group()
    s.add(this.rig)
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, 0.4, 64), new THREE.MeshStandardMaterial({ color: P.ground, roughness: 0.9 }))
    disc.position.y = -0.2; disc.receiveShadow = true
    this.rig.add(disc)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(10, 0.12, 8, 96), new THREE.MeshBasicMaterial({ color: YELLOW }))
    ring.rotation.x = Math.PI / 2
    this.rig.add(ring)
    const road = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.05, 19), new THREE.MeshStandardMaterial({ color: P.road, roughness: 0.95 }))
    road.position.y = 0.02; road.receiveShadow = true
    this.rig.add(road)
    for (let z = -8; z <= 8; z += 2.4) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 1.1), new THREE.MeshBasicMaterial({ color: theme === 'dark' ? YELLOW : 0xffffff }))
      d.position.set(0, 0.05, z)
      this.rig.add(d)
    }
    // Container stack beside the road, varies per page
    const cols = [YELLOW, 0x2a2a2e, theme === 'dark' ? 0x3a3a40 : 0xffffff]
    for (let i = 0; i < 2 + (variant % 3); i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 5.6), new THREE.MeshStandardMaterial({ color: cols[(i + variant) % 3], roughness: 0.6 }))
      b.position.set(-5.2, 1.1 + Math.floor(i / 2) * 2.2, (i % 2) * 5.8 - 3)
      b.castShadow = b.receiveShadow = true
      this.rig.add(b)
    }
    this.truck = buildTruck({ wheels: true, theme })
    this.truck.position.z = 0.4
    this.rig.add(this.truck)
    this.rig.rotation.y = -0.6

    this.vel = 0.0035
    this.drag = null
    this._down = (e) => { this.drag = e.clientX; canvas.setPointerCapture?.(e.pointerId) }
    this._move = (e) => {
      if (this.drag === null) return
      const dx = e.clientX - this.drag
      this.drag = e.clientX
      this.rig.rotation.y += dx * 0.01
      this.vel = dx * 0.0008
    }
    this._up = () => { this.drag = null }
    canvas.addEventListener('pointerdown', this._down)
    canvas.addEventListener('pointermove', this._move)
    window.addEventListener('pointerup', this._up)
    this._resize = () => this.resize()
    window.addEventListener('resize', this._resize)
    this.resize()

    this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting })
    this.io.observe(canvas)
    this.visible = true
    this.clock = new THREE.Clock()
    this.loop = this.loop.bind(this)
    this.raf = requestAnimationFrame(this.loop)
  }

  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  loop() {
    this.raf = requestAnimationFrame(this.loop)
    if (!this.visible) return
    const t = this.clock.getElapsedTime()
    if (!this.reduced && this.drag === null) {
      this.vel += (0.0035 - this.vel) * 0.02
      this.rig.rotation.y += this.vel
    }
    this.truck.position.y = this.reduced ? 0 : Math.sin(t * 8) * 0.02
    this.truck.userData.wheels.forEach((w) => { w.rotation.x += this.reduced ? 0 : 0.08 })
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    this.io.disconnect()
    this.canvas.removeEventListener('pointerdown', this._down)
    this.canvas.removeEventListener('pointermove', this._move)
    window.removeEventListener('pointerup', this._up)
    window.removeEventListener('resize', this._resize)
    this.renderer.dispose()
  }
}
