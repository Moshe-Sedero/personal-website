"use client"

import { useEffect, useRef } from "react"

/*
 * Scroll-driven particle story behind the hero, in plain WebGL (no library).
 * Stage 0: satellite orbit over the Earth's limb. Stage 1: a LiDAR scan of a road and a lead car.
 * Stage 2: a neural network. The story element is the closest [data-hero-story] ancestor; each
 * [data-hero-stage] element inside it marks where a stage is fully formed (its centre at mid-screen).
 *
 * Particle colours below are artwork, not UI colours, so they live here and not in globals.css.
 * The clear colour is read from --background so the canvas blends into the page.
 */

const TAU = Math.PI * 2

type Vec3 = [number, number, number]
type Cloud = [Vec3[], Vec3[]]

function gauss() {
  let u = 0
  let v = 0
  while (!u) u = Math.random()
  while (!v) v = Math.random()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v)
}

function shuffle<T>(a: T[]) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function stageOrbit(N: number): Cloud {
  const k = N / 4500
  const P: Vec3[] = []
  const C: Vec3[] = []
  const ec: Vec3 = [0, -3.3, 0]
  const R = 2.7
  for (let i = 0; i < 1700 * k; i++) {
    let x: number, y: number, z: number
    do {
      x = gauss(); y = gauss(); z = gauss()
      const l = Math.hypot(x, y, z)
      x /= l; y /= l; z /= l
    } while (y < 0.5)
    P.push([ec[0] + x * R, ec[1] + y * R, ec[2] + z * R])
    const rim = 1 - Math.abs(z)
    C.push([0.14 + 0.3 * rim, 0.38 + 0.4 * rim, 0.85 + 0.15 * rim].map((v) => v * (0.55 + 0.6 * rim)) as Vec3)
  }
  const orR = 3.5, sat = TAU * 0.17, oy = ec[1] + 1.75, ky = 0.4, kz = 0.42
  for (let i = 0; i < 1650 * k; i++) {
    const a = Math.random() * TAU
    const x = Math.cos(a) * orR, zz = Math.sin(a) * orR
    P.push([ec[0] + x + 0.03 * gauss(), oy + zz * ky + 0.03 * gauss(), ec[2] + zz * kz])
    const d = ((a - sat + TAU) % TAU) / TAU
    const b = Math.pow(1 - d, 2.2) * 1.1 + 0.3
    C.push([0.1 * b, 0.95 * b, 0.35 * b])
  }
  const sx = ec[0] + Math.cos(sat) * orR, sz = Math.sin(sat) * orR
  const sp: Vec3 = [sx, oy + sz * ky, ec[2] + sz * kz]
  for (let i = 0; i < 220 * k; i++) {
    P.push([sp[0] + gauss() * 0.05, sp[1] + gauss() * 0.05, sp[2] + gauss() * 0.05])
    C.push([0.75, 1, 0.8])
  }
  while (P.length < N) {
    const a = Math.random() * TAU, b = Math.acos(2 * Math.random() - 1), r = 6 + Math.random() * 4
    P.push([r * Math.sin(b) * Math.cos(a), Math.abs(r * Math.cos(b)) * 0.8 - 0.5, -Math.abs(r * Math.sin(b) * Math.sin(a))])
    const s = 0.15 + Math.random() * 0.35
    C.push([s, s, s * 1.1])
  }
  return [P.slice(0, N), C.slice(0, N)]
}

function stageRoad(N: number): Cloud {
  const k = N / 4500
  const P: Vec3[] = []
  const C: Vec3[] = []
  const gy = -0.9
  for (let i = 0; i < 2500 * k; i++) {
    const ring = (Math.random() * 14) | 0
    const r = 0.35 + ring * 0.3 + gauss() * 0.01
    const a = Math.random() * TAU
    const x = Math.cos(a) * r, z = Math.sin(a) * r
    if (Math.abs(x) < 0.55 && z < -0.9 && z > -2.9 && Math.random() < 0.85) { i--; continue }
    P.push([x, gy + gauss() * 0.008, z])
    const t = Math.min(1, r / 4.2)
    C.push([0.1 + 0.15 * t, 1 - 0.4 * t, 0.4 + 0.4 * t].map((v) => v * (1.1 - 0.5 * t)) as Vec3)
  }
  const car: Vec3 = [0, gy, -1.9], w = 0.42, h = 0.5, l = 0.95
  for (let i = 0; i < 800 * k; i++) {
    const f = (Math.random() * 6) | 0
    const u = Math.random() * 2 - 1, v = Math.random() * 2 - 1
    let p: Vec3
    if (f < 2) p = [f ? w : -w, ((v + 1) / 2) * h * (Math.abs(u) < 0.6 ? 1 : 0.6), u * l]
    else if (f < 4) p = [u * w, ((v + 1) / 2) * h * 0.6, f === 2 ? l : -l]
    else p = [u * w, f === 4 ? h : h * 0.55, v * l * (f === 4 ? 0.55 : 1)]
    P.push([car[0] + p[0], car[1] + p[1], car[2] + p[2]])
    C.push([0.75, 0.95, 0.35])
  }
  for (let i = 0; i < 600 * k; i++) {
    const z = -6 + Math.random() * 8
    if (Math.floor((z + 6) / 0.5) % 2) { i--; continue }
    const s = Math.random() < 0.5 ? -1 : 1
    P.push([s * 1.05, gy, z])
    C.push([0.7, 0.75, 0.78])
  }
  while (P.length < N) {
    const s = Math.random() < 0.5 ? -1 : 1
    const pz = -5.5 + ((Math.random() * 9) | 0) * 0.9
    const x = s * (2.1 + Math.random() * 0.4)
    P.push([x + gauss() * 0.03, gy + Math.random() * 1.6, pz + gauss() * 0.03])
    C.push([0.1, 0.6, 0.55])
  }
  return [P.slice(0, N), C.slice(0, N)]
}

type NetNode = { x: number; y: number; z: number; l: number }

function network() {
  const layers = [-2.1, -0.7, 0.7, 2.1]
  const counts = [5, 8, 8, 3]
  const nodes: NetNode[] = []
  layers.forEach((x, li) => {
    const n = counts[li]
    for (let j = 0; j < n; j++) nodes.push({ x, y: (j - (n - 1) / 2) * 0.42, z: gauss() * 0.15, l: li })
  })
  const edges: [NetNode, NetNode][] = []
  nodes.forEach((a) => nodes.forEach((b) => { if (b.l === a.l + 1) edges.push([a, b]) }))
  return { nodes, edges }
}

function stageNet(N: number, nodes: NetNode[], edges: [NetNode, NetNode][]): Cloud {
  const P: Vec3[] = []
  const C: Vec3[] = []
  for (let i = 0; i < 2900 * (N / 4500); i++) {
    const nd = nodes[i % nodes.length]
    P.push([nd.x + gauss() * 0.07, nd.y + gauss() * 0.07, nd.z + gauss() * 0.07])
    C.push([0.3, 1, 0.5])
  }
  while (P.length < N) {
    const [a, b] = edges[(Math.random() * edges.length) | 0]
    const t = Math.random()
    P.push([a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t])
    C.push([0.04, 0.32, 0.13])
  }
  return [P.slice(0, N), C.slice(0, N)]
}

function pack([P, C]: Cloud, order: number[]) {
  const N = order.length
  const p = new Float32Array(N * 3)
  const c = new Float32Array(N * 3)
  order.forEach((s, d) => { p.set(P[s], d * 3); c.set(C[s], d * 3) })
  return [p, c] as const
}

const ROT = `vec3 rot(vec3 p){float cy=cos(uYaw),sy=sin(uYaw);p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);float cx=cos(uTilt),sx=sin(uTilt);return vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);}`

const POINT_VS = `attribute vec3 aA,aB,aC,cA,cB,cC;attribute float aR;
uniform float uT,uTime,uMotion,uAspect,uF,uTilt,uCamY,uDist,uYaw,uDpr,uOX;varying vec3 vC;varying float vA;
${ROT}
float ease(float x){return x*x*(3.-2.*x);}
void main(){
 float s1=ease(clamp((uT-aR*.35)/.65,0.,1.));float s2=ease(clamp((uT-1.-aR*.35)/.65,0.,1.));
 vec3 p=mix(mix(aA,aB,s1),aC,s2);vec3 c=mix(mix(cA,cB,s1),cC,s2);
 float burst=(sin(3.14159*s1)+sin(3.14159*s2))*uMotion;
 vec3 dir=normalize(vec3(sin(aR*91.),cos(aR*57.),sin(aR*33.))+1e-3);
 p+=dir*burst*(.35+aR*.5);
 p+=.025*uMotion*vec3(sin(uTime*1.3+aR*40.),cos(uTime*1.1+aR*31.),sin(uTime*.9+aR*17.));
 p.y-=uCamY;vec3 v=rot(p);v.z-=uDist;float w=-v.z;
 gl_Position=vec4(v.x*uF/uAspect+uOX*w,v.y*uF,0.,w);
 gl_PointSize=clamp((4.2+burst*1.6)*uDpr*3.4/w,1.5,18.);
 vC=c*(1.+burst*.6);vA=smoothstep(.3,1.5,w);}`

const POINT_FS = `precision mediump float;varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);a=a*.55+pow(a,4.)*.9;gl_FragColor=vec4(vC*a*vA,1.);}`

const LINE_VS = `attribute vec3 aP;uniform float uAspect,uF,uTilt,uCamY,uDist,uYaw,uOX;
${ROT}
void main(){vec3 p=aP;p.y-=uCamY;vec3 v=rot(p);v.z-=uDist;gl_Position=vec4(v.x*uF/uAspect+uOX*(-v.z),v.y*uF,0.,-v.z);}`

const LINE_FS = `precision mediump float;uniform float uL;void main(){gl_FragColor=vec4(vec3(.04,.32,.13)*uL,1.);}`

function cssColor(name: string): [number, number, number] {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const m = /^#?([0-9a-f]{6})$/i.exec(raw)
  if (!m) return [0.04, 0.04, 0.04]
  const n = parseInt(m[1], 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

// Map scroll to story time t in [0, 2]: hold on each stage, morph between them.
function storyTime(stages: Element[]) {
  if (stages.length < 3) return 0
  const vh = window.innerHeight
  const c = stages.map((el) => {
    const r = el.getBoundingClientRect()
    return (r.top + r.height / 2 - vh / 2) / vh
  })
  if (c[0] >= 0) return 0
  for (let i = 0; i < c.length - 1; i++) {
    if (c[i] <= 0 && c[i + 1] > 0) {
      const f = -c[i] / (c[i + 1] - c[i])
      const hold = 0.2
      return i + Math.min(1, Math.max(0, (f - hold) / (1 - 2 * hold)))
    }
  }
  return c.length - 1
}

export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const story = cv.closest("[data-hero-story]")
    if (!story) return
    const stages = Array.from(story.querySelectorAll("[data-hero-stage]"))
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false })
    if (!gl) return
    cv.dataset.ready = "true"

    const N = window.innerWidth < 640 ? 3000 : 4500
    const order = shuffle([...Array(N).keys()])
    const { nodes, edges } = network()
    const [pA, cA] = pack(stageOrbit(N), order)
    const [pB, cB] = pack(stageRoad(N), order)
    const [pC, cC] = pack(stageNet(N, nodes, edges), order)
    const rr = new Float32Array(N).map(() => Math.random())

    const program = (vs: string, fs: string) => {
      const p = gl.createProgram()!
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
        const sh = gl.createShader(type)!
        gl.shaderSource(sh, src)
        gl.compileShader(sh)
        gl.attachShader(p, sh)
      }
      gl.linkProgram(p)
      return p
    }
    const P = program(POINT_VS, POINT_FS)
    const L = program(LINE_VS, LINE_FS)
    if (!gl.getProgramParameter(P, gl.LINK_STATUS) || !gl.getProgramParameter(L, gl.LINK_STATUS)) return

    const buffer = (prg: WebGLProgram, name: string, data: Float32Array, size: number) => {
      const b = gl.createBuffer()!
      gl.bindBuffer(gl.ARRAY_BUFFER, b)
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
      return { loc: gl.getAttribLocation(prg, name), b, size }
    }
    const attrs = [
      buffer(P, "aA", pA, 3), buffer(P, "aB", pB, 3), buffer(P, "aC", pC, 3),
      buffer(P, "cA", cA, 3), buffer(P, "cB", cB, 3), buffer(P, "cC", cC, 3),
      buffer(P, "aR", rr, 1),
    ]
    const lineData = new Float32Array(edges.flatMap(([a, b]) => [a.x, a.y, a.z, b.x, b.y, b.z]))
    const lineAttr = buffer(L, "aP", lineData, 3)
    const uniforms = (prg: WebGLProgram, names: string[]) =>
      Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(prg, n)])) as Record<string, WebGLUniformLocation | null>
    const up = uniforms(P, ["uT", "uTime", "uMotion", "uAspect", "uF", "uTilt", "uCamY", "uDist", "uYaw", "uDpr", "uOX"])
    const ul = uniforms(L, ["uAspect", "uF", "uTilt", "uCamY", "uDist", "uYaw", "uL", "uOX"])
    const bg = cssColor("--background")

    let W = 1, H = 1, dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.5 : 2)
      W = cv.clientWidth || 1
      H = cv.clientHeight || 1
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      gl.viewport(0, 0, cv.width, cv.height)
      req()
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    let target = 0, cur = 0, mx = 0, my = 0, smx = 0, smy = 0
    let visible = true
    let raf = 0
    const req = () => { if (!raf && visible) raf = requestAnimationFrame(frame) }
    const onScroll = () => {
      const t = storyTime(stages)
      // Reduced motion: no morphing, each stage appears as a still frame.
      target = reduce.matches ? Math.round(t) : t
      req()
    }
    const onPointer = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5
      my = e.clientY / window.innerHeight - 0.5
      req()
    }
    const mix = (a: number, b: number, t: number) => a + (b - a) * t

    function frame(ms: number) {
      raf = 0
      if (!visible || !gl) return
      const motion = reduce.matches ? 0 : 1
      cur += (target - cur) * (motion ? 0.06 : 1)
      smx += (mx - smx) * 0.05 * motion
      smy += (my - smy) * 0.05 * motion
      const t = cur, tB = Math.min(1, t), tC = Math.max(0, t - 1)
      const tilt = mix(mix(0.08, 0.62, tB), 0.02, tC) + smy * 0.18 * motion
      const camY = mix(mix(-0.2, -0.35, tB), 0, tC)
      const dist = mix(mix(5.2, 4.6, tB), 5.4, tC)
      const yaw = smx * 0.35 * motion + (motion ? Math.sin(ms * 0.00012) * 0.12 : 0) + mix(0, 0.5, tB) * (1 - tC)
      const aspect = W / H
      const f = aspect < 1 ? 1.9 * aspect : 1.9
      const ox = aspect > 1.15 ? 0.3 : 0

      gl.clearColor(bg[0], bg[1], bg[2], 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE)

      const lineAlpha = Math.max(0, (t - 1.6) / 0.4)
      if (lineAlpha > 0) {
        gl.useProgram(L)
        gl.bindBuffer(gl.ARRAY_BUFFER, lineAttr.b)
        gl.enableVertexAttribArray(lineAttr.loc)
        gl.vertexAttribPointer(lineAttr.loc, 3, gl.FLOAT, false, 0, 0)
        gl.uniform1f(ul.uAspect, aspect); gl.uniform1f(ul.uF, f); gl.uniform1f(ul.uTilt, tilt)
        gl.uniform1f(ul.uCamY, camY); gl.uniform1f(ul.uDist, dist); gl.uniform1f(ul.uYaw, yaw)
        gl.uniform1f(ul.uL, lineAlpha); gl.uniform1f(ul.uOX, ox)
        gl.drawArrays(gl.LINES, 0, lineData.length / 3)
        gl.disableVertexAttribArray(lineAttr.loc)
      }

      gl.useProgram(P)
      for (const a of attrs) {
        gl.bindBuffer(gl.ARRAY_BUFFER, a.b)
        gl.enableVertexAttribArray(a.loc)
        gl.vertexAttribPointer(a.loc, a.size, gl.FLOAT, false, 0, 0)
      }
      gl.uniform1f(up.uT, t); gl.uniform1f(up.uTime, ms * 0.001); gl.uniform1f(up.uMotion, motion)
      gl.uniform1f(up.uAspect, aspect); gl.uniform1f(up.uF, f); gl.uniform1f(up.uTilt, tilt)
      gl.uniform1f(up.uCamY, camY); gl.uniform1f(up.uDist, dist); gl.uniform1f(up.uYaw, yaw)
      gl.uniform1f(up.uDpr, dpr); gl.uniform1f(up.uOX, ox)
      gl.drawArrays(gl.POINTS, 0, N)

      if (motion || Math.abs(target - cur) > 0.001) req()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; req() })
    io.observe(story)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pointermove", onPointer, { passive: true })
    reduce.addEventListener("change", onScroll)
    resize()
    onScroll()
    cur = target

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onPointer)
      reduce.removeEventListener("change", onScroll)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100" />
}
