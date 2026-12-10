import * as THREE from 'three'
import { PALETTES, YELLOW, buildContainer, LOW, DPR, SHADOW } from './truck'

/** Rotatable 3D showcase of a 20ft and a 40ft MMB container with a dimension guide. */
export class ContainerStage {
  constructor(canvas, { theme = 'light' } = {}) {
    const P = PALETTES[theme]
    this.canvas = canvas
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }))
    r.setPixelRatio(DPR())
    r.shadowMap.enabled = true
    r.shadowMap.type = LOW ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap
    const s = (this.scene = new THREE.Scene())
    this.camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200)
    this.camera.position.set(11, 6.5, 12.5)
    this.camera.lookAt(0, 1.1, 0)
    s.add(new THREE.HemisphereLight(0xffffff, theme === 'dark' ? 0x222222 : 0xcfcfc6, theme === 'dark' ? 0.8 : 1.1))
    const sun = new THREE.DirectionalLight(0xffffff, 2.1)
    sun.position.set(10, 18, 6); sun.castShadow = true
    sun.shadow.mapSize.set(SHADOW(1024), SHADOW(1024))
    Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 })
    s.add(sun)

    this.rig = new THREE.Group()
    s.add(this.rig)
    const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshStandardMaterial({ color: P.ground, roughness: 0.95 }))
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true
    this.rig.add(floor)
    const ring = new THREE.Mesh(new THREE.RingGeometry(8.85, 9, 96), new THREE.MeshBasicMaterial({ color: YELLOW, side: THREE.DoubleSide }))
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01
    this.rig.add(ring)

    const lineM = new THREE.MeshBasicMaterial({ color: theme === 'dark' ? YELLOW : 0x111111 })
    this.units = [6.06, 12.19].map((m) => {
      const len = m * 0.62
      const g = new THREE.Group()
      const c = buildContainer(theme, len)
      c.position.y = 1.3
      c.traverse((o) => { if (o.isMesh) o.castShadow = true })
      g.add(c)
      // dimension guide along the length, at the base
      const dim = new THREE.Group()
      dim.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, len), lineM))
      ;[-len / 2, len / 2].forEach((z) => {
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 0.05), lineM)
        tick.position.z = z
        dim.add(tick)
      })
      dim.position.set(1.9, 0.05, 0)
      g.add(dim)
      g.scale.setScalar(0.001)
      this.rig.add(g)
      return g
    })
    this.active = 1
    this.rig.rotation.y = -0.5

    this.vel = 0.003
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
    this.loop = this.loop.bind(this)
    this.raf = requestAnimationFrame(this.loop)
  }

  show(i) { this.active = i }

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
    const k = this.reduced ? 1 : 0.12
    this.units.forEach((u, i) => {
      const t = i === this.active ? 1 : 0.001
      u.scale.setScalar(u.scale.x + (t - u.scale.x) * k)
      u.position.y = (1 - u.scale.x) * 2
    })
    if (!this.reduced && this.drag === null) {
      this.vel += (0.003 - this.vel) * 0.02
      this.rig.rotation.y += this.vel
    }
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
