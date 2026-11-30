// App.jsx — Portfolio for Pondit Chandro Roy (Junior Backend Developer)
// Setup: npm i three  |  Put in /public:  profile.jpg (your photo)  and  cv.pdf
// Theme uses CSS variables, so no Tailwind darkMode config is needed.
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* ============================ EDIT YOUR CONTENT ============================ */
const PROFILE = {
  name: "Pondit Chandro Roy",
  roles: [
    "Junior Backend Developer",
    
    "FastAPI REST API builder",
    "PostgreSQL database designer",
    "React + Tailwind frontend dev",
  ],
  tagline:
    "I build REST APIs with Python, FastAPI and PostgreSQL, and I can build the frontend too. I'm looking for my first backend job.",
  email: "ponditroy817@gmail.com",
  location: "Bangladesh",
  photo: "/pondit.png",
  cv: "/Ponditcv.pdf",
};

const SOCIALS = [
  { id: "github", label: "GitHub", href: "https://github.com/pondit21" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/ponditroy" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/pondit.chandra.roy" },
];

const ABOUT = [
  "I'm a junior backend developer who likes turning a messy idea into a clean, documented API. I work with Python and FastAPI and design PostgreSQL schemas that stay fast as data grows.",
  "I also know HTML, CSS, Tailwind CSS, JavaScript and React, so I understand what the frontend needs from an API. I want a junior backend role where I can learn from a team and ship real features.",
];

const SERVICES = [
  { t: "REST API development", d: "Clean endpoints, validation, error handling and auto-generated Swagger docs." },
  { t: "Database design", d: "PostgreSQL schemas, relations, migrations, indexes and optimized queries." },
  { t: "Auth and security", d: "JWT login, password hashing, role-based access and protected routes." },
  { t: "Frontend integration", d: "React and Tailwind UIs that consume the APIs I build." },
  { t: "Docker workflows", d: "Learning to containerize FastAPI apps and connect services with Docker Compose." },
  { t: "Testing and reliability", d: "Building confidence with API tests, validation, error handling and clear docs." },
];

const BACKEND_FOCUS = [
  { title: "Secure API design", text: "Authentication, authorization, input validation and consistent error responses." },
  { title: "Database performance", text: "Thoughtful PostgreSQL schemas, indexes, transactions and efficient queries." },
  { title: "Production foundations", text: "Docker-based environments, automated tests, API documentation and maintainable deployments." },
];

const SKILLS = {
  Backend: ["Python", "FastAPI", "REST API", "JWT Auth", "Pydantic", "Uvicorn"],
  Database: ["PostgreSQL", "SQLAlchemy", "Alembic", "SQL Joins", "Indexes"],
  Frontend: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "React"],
  Tools: ["Git & GitHub", "Postman", "Swagger / OpenAPI", "Linux basics", "Docker (learning)"],
};

// Replace with your real projects. Keep the structure.
const PROJECTS = [
  {
    title: "Blog REST API",
    desc: "A complete blog backend with user accounts, posts, comments and pagination.",
    features: ["JWT login and signup", "CRUD for posts and comments", "Pagination and search", "Swagger docs"],
    endpoints: ["POST /auth/login", "GET /posts?page=1", "POST /posts/{id}/comments"],
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "JWT"],
    code: "https://github.com/your-username/blog-api",
    live: "https://your-demo.com/docs",
  },
  {
    title: "E-commerce API",
    desc: "Products, cart and orders with stock checks and an admin role.",
    features: ["Product catalog with filters", "Cart and order flow", "Admin-only routes", "Alembic migrations"],
    endpoints: ["GET /products?category=", "POST /cart/items", "POST /orders"],
    stack: ["FastAPI", "PostgreSQL", "Alembic", "Pydantic"],
    code: "https://github.com/your-username/ecommerce-api",
  },
  {
    title: "Task Manager",
    desc: "Full-stack task app: FastAPI backend with a React and Tailwind frontend.",
    features: ["Create, filter and complete tasks", "Per-user task lists", "Responsive React UI", "Dark mode"],
    endpoints: ["GET /tasks?status=open", "PATCH /tasks/{id}", "DELETE /tasks/{id}"],
    stack: ["React", "Tailwind", "FastAPI", "PostgreSQL"],
    code: "https://github.com/your-username/task-manager",
    live: "https://your-task-app.com",
  },
  {
    title: "URL Shortener",
    desc: "Short links with redirect, click counter and expiry dates.",
    features: ["Unique short codes", "Click analytics", "Link expiry", "Rate limiting"],
    endpoints: ["POST /links", "GET /{code}", "GET /links/{code}/stats"],
    stack: ["FastAPI", "PostgreSQL", "Python"],
    code: "https://github.com/your-username/url-shortener",
  },
];

const JOURNEY = [
  { when: "Now", what: "Open to junior backend roles", sub: "Building portfolio projects and practicing daily." },
  { when: "Learning", what: "Docker, pytest, CI/CD", sub: "Making my APIs production-ready." },
  { when: "Education", what: "Your degree / course name", sub: "Institute name, year" },
];
/* ========================================================================== */

const SNIPPET = `@router.post("/posts", response_model=PostOut, status_code=201)
def create_post(data: PostIn, db: Session = Depends(get_db),
                user: User = Depends(current_user)):
    post = Post(**data.model_dump(), author_id=user.id)
    db.add(post); db.commit(); db.refresh(post)
    return post`;

const STYLES = `
:root{--bg:#f7f9ff;--surface:rgba(255,255,255,.88);--line:#dce4f2;--text:#17233d;--muted:#596982;--accent:#3159d9;--accent2:#087e9d;--onacc:#fff;--code:#0b0d22;--btn:#263f9b;--btntext:#fff;--btnline:#b8c5dc}
.dark{--bg:#05070f;--surface:rgba(12,17,40,.72);--line:#1d2552;--text:#eaf0ff;--muted:#8e9ad0;--accent:#7b9bff;--accent2:#19e6ff;--onacc:#05070f;--code:#070a18;--btn:#f3f6ff;--btntext:#05070f;--btnline:rgba(234,240,255,.5)}
html{scroll-behavior:smooth;overflow-x:clip}
.page{background:var(--bg);color:var(--text);transition:background .3s,color .3s;font-family:'Plus Jakarta Sans',system-ui,sans-serif}
.grid>*{min-width:0}
.mono{font-family:'JetBrains Mono',ui-monospace,monospace}
.muted{color:var(--muted)} .acc{color:var(--accent)} .acc2{color:var(--accent2)}
.surface{background:var(--surface);border:1px solid var(--line);backdrop-filter:blur(10px)}
.bggrid{position:fixed;inset:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:56px 56px;opacity:.22;-webkit-mask-image:radial-gradient(ellipse at 50% 30%,#000 15%,transparent 75%);mask-image:radial-gradient(ellipse at 50% 30%,#000 15%,transparent 75%);animation:gridmove 10s linear infinite}
.blob{position:absolute;border-radius:9999px;filter:blur(100px);opacity:.18;animation:floaty 14s ease-in-out infinite}
.dark .bggrid{opacity:.4}.dark .blob{opacity:.28}
.lineb{border:1px solid var(--line)}
.btn{display:inline-block;border-radius:8px;padding:.6rem 1.2rem;font-size:.875rem;font-weight:700;transition:transform .15s,opacity .15s}
.btn:hover{transform:translateY(-2px)} .btn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.btn-main{background:var(--btn);color:var(--btntext)}.btn-main:hover{box-shadow:0 0 0 2px var(--accent2),0 0 22px color-mix(in srgb,var(--accent2) 60%,transparent)}
.btn-line{border:1px solid var(--btnline)} .btn-line:hover{border-color:var(--accent2);color:var(--accent2);box-shadow:0 0 14px color-mix(in srgb,var(--accent2) 40%,transparent)}
.ring{position:relative;padding:4px;border-radius:9999px;overflow:hidden}
.ring::before{content:'';position:absolute;inset:-50%;background:conic-gradient(var(--accent),var(--accent2),var(--accent));animation:spin 4s linear infinite}
.ring>div{position:relative;border-radius:9999px;overflow:hidden;background:var(--surface)}
.caret::after{content:'▌';margin-left:2px;color:var(--accent);animation:blink 1s steps(1) infinite}
.float{animation:floaty 6s ease-in-out infinite}
.marquee{display:flex;width:max-content;animation:marquee 32s linear infinite}
.chip{border:1px solid var(--line);border-radius:9999px;padding:.25rem .75rem;font-size:.875rem;transition:border-color .2s,color .2s}
.chip:hover{border-color:var(--accent);color:var(--accent)}
.field{width:100%;border-radius:8px;border:1px solid var(--line);background:var(--surface);padding:.5rem .75rem;font-size:.875rem;color:var(--text)}
.field:focus{outline:2px solid var(--accent)}
.reveal{opacity:0;transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1);will-change:transform,opacity}
.reveal.up{transform:translateY(40px)}.reveal.left{transform:translateX(-48px)}.reveal.right{transform:translateX(48px)}.reveal.zoom{transform:scale(.92)}
.reveal.in{opacity:1;transform:none}
.reveal .bar{transform:scaleX(0);transform-origin:left;transition:transform .9s .35s cubic-bezier(.2,.7,.2,1)}
.reveal.in .bar{transform:scaleX(1)}
.cursor-effects{mix-blend-mode:screen}
.zap:hover{border-color:var(--accent2);box-shadow:0 0 0 1px var(--accent2),0 0 28px color-mix(in srgb,var(--accent2) 30%,transparent)}
.bar{position:relative}.bar::after{content:"";position:absolute;right:-2px;top:-3px;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 12px 4px var(--accent2)}
.flicker{animation:flicker 5s infinite}
@keyframes flicker{0%,17%,21%,60%,63%,100%{opacity:1}19%,61%{opacity:.35}20%{opacity:.8}}
@keyframes gridmove{to{background-position:0 56px,0 0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes blink{50%{opacity:0}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
@keyframes marquee{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;scroll-behavior:auto!important}.reveal{opacity:1!important;transform:none!important;transition:none!important}}
@media (max-width:640px){.chat-panel{width:calc(100vw - 3rem);right:1rem;bottom:5.5rem}}
`;

/* ---------------- hooks ---------------- */
function useTheme() {
  const [dark, setDark] = useState(() => {
    try { const s = localStorage.getItem("theme"); if (s) return s === "dark"; } catch {}
    return true; // dark by default
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
}

function useTyper(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, j = 0, del = false, t;
    const tick = () => {
      const w = words[i];
      if (!del) {
        j++; setText(w.slice(0, j));
        if (j === w.length) { del = true; t = setTimeout(tick, 1500); return; }
      } else {
        j--; setText(w.slice(0, j));
        if (j === 0) { del = false; i = (i + 1) % words.length; }
      }
      t = setTimeout(tick, del ? 35 : 70);
    };
    tick();
    return () => clearTimeout(t);
  }, []);
  return text;
}

function useLines(total) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((c) => (c > total + 6 ? 0 : c + 1)), 480);
    return () => clearInterval(t);
  }, [total]);
  return Math.min(n, total);
}

function useActive(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const n = document.getElementById(id); n && io.observe(n); });
    return () => io.disconnect();
  }, []);
  return active;
}

function useScrollPct() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      h.style.setProperty("--sy", h.scrollTop);
      setP((h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100);
    };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return p;
}

/* ---------------- 3D: wireframe core + data network + request packets ---------------- */
function Scene3D({ dark }) {
  const mount = useRef(null);
  useEffect(() => {
    const el = mount.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c1 = dark ? 0x7b9bff : 0x2f4bff;
    const c2 = dark ? 0x19e6ff : 0x0077a8;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 8;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const group = new THREE.Group();
    scene.add(group);

    // core = the API server
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.3, 1),
      new THREE.MeshBasicMaterial({ color: c1, wireframe: true, transparent: true, opacity: 0.7 })
    );
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.6, 0),
      new THREE.MeshBasicMaterial({ color: c2, wireframe: true })
    );
    group.add(core, inner);

    // network shell
    const N = 80, pts = [];
    for (let i = 0; i < N; i++) {
      const d = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      pts.push(d.multiplyScalar(2.4 + Math.random() * 1.1));
    }
    const edges = [], coords = [];
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++)
        if (pts[i].distanceTo(pts[j]) < 1.6) { edges.push([i, j]); coords.push(...pts[i].toArray(), ...pts[j].toArray()); }
    const nodeGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(coords, 3));
    group.add(
      new THREE.Points(nodeGeo, new THREE.PointsMaterial({ color: c1, size: 0.1 })),
      new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: c1, transparent: true, opacity: 0.3 }))
    );

    // request packets
    const P = 28;
    const packets = Array.from({ length: P }, () => ({ e: Math.floor(Math.random() * edges.length), t: Math.random(), s: 0.006 + Math.random() * 0.01 }));
    const pos = new Float32Array(P * 3);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    group.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: c2, size: 0.18 })));

    // electric arcs from the core to random nodes (tesla-coil effect)
    const ARCS = 4, SEG = 7;
    const arcPos = new Float32Array(ARCS * SEG * 6);
    const arcGeo = new THREE.BufferGeometry();
    arcGeo.setAttribute("position", new THREE.BufferAttribute(arcPos, 3));
    group.add(new THREE.LineSegments(arcGeo, new THREE.LineBasicMaterial({ color: dark ? 0xffffff : c2, transparent: true, opacity: 0.9 })));
    let tick = 0;
    const zap = () => {
      let k = 0;
      for (let a = 0; a < ARCS; a++) {
        const target = pts[(Math.random() * N) | 0];
        let prev = new THREE.Vector3();
        for (let s = 1; s <= SEG; s++) {
          const cur = target.clone().multiplyScalar(s / SEG);
          if (s < SEG) cur.add(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.55));
          prev.toArray(arcPos, k); cur.toArray(arcPos, k + 3); k += 6; prev = cur;
        }
      }
      arcGeo.attributes.position.needsUpdate = true;
    };

    // orbit rings
    const rings = [2.1, 3.2].map((r, i) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 160), new THREE.MeshBasicMaterial({ color: c1, transparent: true, opacity: 0.5 }));
      m.rotation.x = Math.PI / 2.4 + i * 0.7; m.rotation.y = i * 0.9;
      group.add(m);
      return m;
    });
    const sats = [0, 1, 2].map((i) => {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshBasicMaterial({ color: c2, wireframe: true }));
      group.add(m);
      return { m, r: 2.1 + (i % 2) * 1.1, a: (i * Math.PI * 2) / 3, s: 0.008 + i * 0.003, tilt: 0.5 + i * 0.5 };
    });

    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);
    const mouse = { x: 0, y: 0 };
    const onMove = (e) => { mouse.x = (e.clientX / innerWidth - 0.5) * 2; mouse.y = (e.clientY / innerHeight - 0.5) * 2; };
    window.addEventListener("pointermove", onMove);

    let raf;
    const frame = () => {
      group.rotation.y += 0.0025;
      group.rotation.x += (mouse.y * 0.35 - group.rotation.x) * 0.04;
      group.rotation.z += (-mouse.x * 0.15 - group.rotation.z) * 0.04;
      core.rotation.y -= 0.008; core.rotation.x += 0.004;
      if (tick++ % 5 === 0) zap();
      inner.rotation.y += 0.02; inner.rotation.z += 0.012;
      rings[0].rotation.z += 0.004; rings[1].rotation.z -= 0.003;
      sats.forEach((s) => {
        s.a += s.s;
        s.m.position.set(Math.cos(s.a) * s.r, Math.sin(s.a) * s.r * Math.sin(s.tilt), Math.sin(s.a) * s.r * Math.cos(s.tilt));
        s.m.rotation.x += 0.02; s.m.rotation.y += 0.02;
      });
      packets.forEach((p, i) => {
        p.t += p.s;
        if (p.t > 1) { p.t = 0; p.e = Math.floor(Math.random() * edges.length); }
        const [a, b] = edges[p.e];
        new THREE.Vector3().lerpVectors(pts[a], pts[b], p.t).toArray(pos, i * 3);
      });
      pg.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    const loop = () => { frame(); raf = requestAnimationFrame(loop); };
    reduce ? frame() : loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [dark]);
  return <div ref={mount} className="absolute inset-0" aria-hidden="true" />;
}

/* ---------------- motion graphic: Client -> FastAPI -> PostgreSQL ---------------- */
function Dot({ x1, x2, y, s, color }) {
  const f = (n) => n.toFixed(2);
  return (
    <circle r="5" cy={y} fill={color}>
      <animate attributeName="cx" values={`${x1};${x1};${x2};${x2}`} keyTimes={`0;${f(s)};${f(s + 0.2)};1`} dur="4s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes={`0;${f(s)};${f(s + 0.2)};${f(s + 0.21)};1`} dur="4s" repeatCount="indefinite" />
    </circle>
  );
}

function RequestFlow({ reduce }) {
  const nodes = [["Client", 10], ["FastAPI", 220], ["PostgreSQL", 430]];
  return (
    <svg viewBox="0 0 580 130" className="w-full" role="img" aria-label="Request flow: client to FastAPI to PostgreSQL and back">
      {nodes.map(([label, x]) => (
        <g key={label}>
          <rect x={x} y="35" width="140" height="56" rx="10" fill="var(--surface)" stroke="var(--line)" />
          <text x={x + 70} y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)" className="mono">{label}</text>
        </g>
      ))}
      {[[150, 220], [360, 430]].map(([a, b]) => (
        <g key={a} stroke="var(--line)" strokeDasharray="4 4">
          <line x1={a} y1="55" x2={b} y2="55" /><line x1={a} y1="75" x2={b} y2="75" />
        </g>
      ))}
      {!reduce && (
        <>
          <Dot x1={150} x2={220} y={55} s={0.03} color="var(--accent)" />
          <Dot x1={360} x2={430} y={55} s={0.28} color="var(--accent)" />
          <Dot x1={430} x2={360} y={75} s={0.53} color="var(--accent2)" />
          <Dot x1={220} x2={150} y={75} s={0.78} color="var(--accent2)" />
        </>
      )}
      <text x="10" y="118" fontSize="11" fill="var(--muted)" className="mono">request</text>
      <circle cx="68" cy="114" r="4" fill="var(--accent)" />
      <text x="90" y="118" fontSize="11" fill="var(--muted)" className="mono">response</text>
      <circle cx="158" cy="114" r="4" fill="var(--accent2)" />
    </svg>
  );
}


/* ---------------- page background: grid + glow + code rain + 3D shapes ---------------- */
function CodeRain({ dark }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current, ctx = c.getContext("2d");
    const chars = "01{}[]<>/=;()$#SELECTdefJWT".split("");
    const size = 16;
    let w, h, drops, raf, last = 0;
    const init = () => {
      w = c.width = innerWidth; h = c.height = innerHeight;
      drops = Array.from({ length: Math.floor(w / size) }, () => Math.random() * (h / size));
    };
    init();
    addEventListener("resize", init);
    const draw = (ts) => {
      raf = requestAnimationFrame(draw);
      if (ts - last < 60) return;
      last = ts;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.1)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = dark ? "rgba(25,230,255,0.9)" : "rgba(49,89,217,0.3)";
      ctx.font = size + "px monospace";
      drops.forEach((y, i) => {
        ctx.fillText(chars[(Math.random() * chars.length) | 0], i * size, y * size);
        drops[i] = y * size > h && Math.random() > 0.975 ? 0 : y + 1;
      });
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", init); };
  }, [dark]);
  return <canvas ref={ref} className="fixed inset-0 h-full w-full" style={{ opacity: dark ? 0.22 : 0.035 }} aria-hidden="true" />;
}

function ThreeBg({ dark }) {
  const mount = useRef(null);
  useEffect(() => {
    const el = mount.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c1 = dark ? 0x7b9bff : 0x2f4bff, c2 = dark ? 0x19e6ff : 0x0077a8;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 10;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    // floating particles spread down the whole page
    const COUNT = 380, arr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 1] = 5 - Math.random() * 40;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: c1, size: 0.07, transparent: true, opacity: dark ? 0.8 : 0.3 })));
    const pp = [];
    for (let i = 0; i < COUNT; i++) pp.push(new THREE.Vector3(arr[i * 3], arr[i * 3 + 1], arr[i * 3 + 2]));
    const bedges = [], bc = [];
    for (let i = 0; i < COUNT && bedges.length < 520; i++)
      for (let j = i + 1; j < COUNT && bedges.length < 520; j++)
        if (pp[i].distanceTo(pp[j]) < 3.4) { bedges.push([i, j]); bc.push(...pp[i].toArray(), ...pp[j].toArray()); }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute("position", new THREE.Float32BufferAttribute(bc, 3));
    scene.add(new THREE.LineSegments(bg, new THREE.LineBasicMaterial({ color: c1, transparent: true, opacity: dark ? 0.16 : 0.07 })));
    const PK = 46;
    const pk = Array.from({ length: PK }, () => ({ e: Math.floor(Math.random() * Math.max(1, bedges.length)), t: Math.random(), s: 0.01 + Math.random() * 0.02 }));
    const pkArr = new Float32Array(PK * 3);
    const pkg = new THREE.BufferGeometry();
    pkg.setAttribute("position", new THREE.BufferAttribute(pkArr, 3));
    scene.add(new THREE.Points(pkg, new THREE.PointsMaterial({ color: c2, size: 0.16 })));

    // big wireframe shapes the page scrolls past
    const geos = [
      new THREE.TorusKnotGeometry(1.1, 0.32, 90, 12), new THREE.IcosahedronGeometry(1.5, 0),
      new THREE.OctahedronGeometry(1.3, 0), new THREE.BoxGeometry(1.6, 2.6, 1.3, 2, 5, 2), new THREE.TorusGeometry(1.4, 0.35, 12, 40),
    ];
    const shapes = geos.map((g, i) => {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: i % 2 ? c2 : c1, wireframe: true, transparent: true, opacity: dark ? 0.28 : 0.12 }));
      m.userData = { y: -4 - i * 7.5, side: i % 2 ? 1 : -1, rx: 0.003 + i * 0.001 };
      scene.add(m);
      return m;
    });

    let vw = 16;
    const resize = () => {
      renderer.setSize(innerWidth, innerHeight);
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      vw = 2 * Math.tan((25 * Math.PI) / 180) * 10 * camera.aspect;
      shapes.forEach((m) => m.position.set(m.userData.side * vw * 0.4, m.userData.y, 0));
    };
    resize();
    addEventListener("resize", resize);
    const mouse = { x: 0, y: 0 };
    const onMove = (e) => { mouse.x = (e.clientX / innerWidth - 0.5) * 2; mouse.y = (e.clientY / innerHeight - 0.5) * 2; };
    addEventListener("pointermove", onMove);

    let raf;
    const frame = () => {
      const d = document.documentElement;
      const sp = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight);
      camera.position.y += (-sp * 32 - mouse.y * 0.4 - camera.position.y) * 0.08;
      camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.05;
      shapes.forEach((m) => { m.rotation.x += m.userData.rx; m.rotation.y += 0.005; });
      if (bedges.length) {
        pk.forEach((p, i) => {
          p.t += p.s;
          if (p.t > 1) { p.t = 0; p.e = Math.floor(Math.random() * bedges.length); }
          const [a, b] = bedges[p.e];
          new THREE.Vector3().lerpVectors(pp[a], pp[b], p.t).toArray(pkArr, i * 3);
        });
        pkg.attributes.position.needsUpdate = true;
      }
      renderer.render(scene, camera);
    };
    const loop = () => { frame(); raf = requestAnimationFrame(loop); };
    reduce ? frame() : loop();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [dark]);
  return <div ref={mount} className="fixed inset-0" aria-hidden="true" />;
}

function Background({ dark }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" style={{ contain: "paint" }} aria-hidden="true">
      <ThreeBg dark={dark} />
      <div className="bggrid" />
      <div className="blob" style={{ left: "-8rem", top: "-6rem", width: "30rem", height: "30rem", background: "var(--accent)" }} />
      <div className="blob" style={{ right: "-8rem", bottom: "-6rem", width: "28rem", height: "28rem", background: "var(--accent2)", animationDelay: "4s" }} />
      <Lightning dark={dark} />
      <CodeRain dark={dark} />
    </div>
  );
}

/* ---------------- syntax-highlighted code with line numbers ---------------- */
const TOK = /(@\w+|"[^"]*"|\b(?:def|return|from|import|async|await|class)\b|\b[a-z_]\w*(?=\())/g;
function Code({ text }) {
  return text.split("\n").map((ln, i) => (
    <div key={i} className="flex">
      <span className="mr-4 w-4 select-none text-right opacity-40">{i + 1}</span>
      <span className="whitespace-pre">
        {ln.split(TOK).map((p, k) => {
          let c;
          if (k % 2 === 1) {
            if (p[0] === "@") c = "#ffb86b";
            else if (p[0] === '"') c = "#7ee787";
            else if (/^(def|return|from|import|async|await|class)$/.test(p)) c = "#c792ff";
            else c = "#82aaff";
          }
          return <span key={k} style={c ? { color: c } : undefined}>{p}</span>;
        })}
      </span>
    </div>
  ));
}


/* ---------------- scroll reveal + custom mouse cursor ---------------- */
function Reveal({ children, delay = 0, from = "up", className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${from} ${on ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Lightning({ dark }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current, ctx = c.getContext("2d");
    let w, h, raf, timer;
    const bolts = [];
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    size();
    addEventListener("resize", size);
    const path = (x, y, steps, dx) => {
      const p = [[x, y]];
      for (let i = 0; i < steps; i++) { x += (Math.random() - 0.5) * 2 * dx; y += 16 + Math.random() * 20; p.push([x, y]); }
      return p;
    };
    const spawn = () => {
      const main = path(Math.random() * w, 0, Math.floor((h * (0.3 + Math.random() * 0.5)) / 26), 28);
      const branches = [];
      main.forEach(([bx, by], i) => { if (i > 2 && Math.random() < 0.14) branches.push(path(bx, by, 3 + ((Math.random() * 4) | 0), 36)); });
      bolts.push({ main, branches, born: performance.now(), life: 520 });
      timer = setTimeout(spawn, 2200 + Math.random() * 4200);
    };
    timer = setTimeout(spawn, 1200);
    const stroke = (p, col, wd, blur) => {
      ctx.beginPath();
      p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.shadowBlur = blur; ctx.shadowColor = col;
      ctx.stroke();
    };
    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i], age = (now - b.born) / b.life;
        if (age >= 1) { bolts.splice(i, 1); continue; }
        ctx.globalAlpha = (1 - age) * (Math.random() > 0.3 ? 1 : 0.35);
        const col = dark ? "#19e6ff" : "#2f4bff";
        [b.main, ...b.branches].forEach((p, k) => stroke(p, col, k ? 1 : 2.2, 16));
        stroke(b.main, "#ffffff", 1, 0);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); removeEventListener("resize", size); };
  }, [dark]);
  return <canvas ref={ref} className="fixed inset-0 h-full w-full" style={{ opacity: dark ? 0.7 : 0.16 }} aria-hidden="true" />;
}

function Cursor() {
  const cv = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = cv.current;
    const ctx = canvas.getContext("2d");
    let w, h;
    const size = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight; };
    size();
    addEventListener("resize", size);
    let mx = innerWidth / 2, my = innerHeight / 2, raf;
    const trail = [], sparks = [];
    const jag = (x1, y1, x2, y2, amp) => {
      const d = Math.hypot(x2 - x1, y2 - y1) || 1, n = Math.max(2, Math.floor(d / 9));
      const nx = -(y2 - y1) / d, ny = (x2 - x1) / d, p = [[x1, y1]];
      for (let i = 1; i < n; i++) { const t = i / n, o = (Math.random() - 0.5) * amp; p.push([x1 + (x2 - x1) * t + nx * o, y1 + (y2 - y1) * t + ny * o]); }
      p.push([x2, y2]);
      return p;
    };
    const stroke = (p, col, wd, blur) => {
      ctx.beginPath();
      p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.shadowBlur = blur; ctx.shadowColor = col;
      ctx.stroke();
    };
    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      const now = performance.now();
      trail.push({ x: mx, y: my, t: now });
      if (trail.length > 12) trail.shift();
      if (Math.random() < 0.35) sparks.push({ x: mx, y: my, a: Math.random() * 6.28, len: 18 + Math.random() * 30, born: now, life: 180 });
    };
    const down = () => {
      const now = performance.now();
      for (let i = 0; i < 10; i++) sparks.push({ x: mx, y: my, a: (i / 10) * 6.28 + Math.random() * 0.4, len: 45 + Math.random() * 60, born: now, life: 300 });
    };
    addEventListener("pointermove", move);
    addEventListener("pointerdown", down);
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, w, h);
      const dark = document.documentElement.classList.contains("dark");
      ctx.globalCompositeOperation = dark ? "lighter" : "multiply";
      const col = dark ? "#19e6ff" : "#3159d9";
      while (trail.length && now - trail[0].t > 240) trail.shift();
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1], b = trail[i];
        ctx.globalAlpha = Math.max(0, 1 - (now - b.t) / 240);
        const pth = jag(a.x, a.y, b.x, b.y, 10);
        stroke(pth, col, 2.4, 14); stroke(pth, "#ffffff", 1, 0);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i], age = (now - sp.born) / sp.life;
        if (age >= 1) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = 1 - age;
        const L = sp.len * (0.5 + 0.5 * age);
        const pth = jag(sp.x, sp.y, sp.x + Math.cos(sp.a) * L, sp.y + Math.sin(sp.a) * L, 12);
        stroke(pth, col, 1.6, 12); stroke(pth, "#ffffff", 0.8, 0);
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
    };
  }, []);
  return <canvas ref={cv} className="cursor-effects pointer-events-none fixed inset-0 z-[99] h-full w-full" aria-hidden="true" />;
}

/* ---------------- UI pieces ---------------- */
const ICONS = {
  github: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
  linkedin: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  facebook: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z",
};

function SocialLink({ s, big }) {
  return (
    <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="btn btn-line inline-flex items-center gap-2 !px-3 !py-2 font-medium">
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d={ICONS[s.id]} /></svg>
      {big && <span>{s.label}</span>}
    </a>
  );
}

function Avatar() {
  const [ok, setOk] = useState(true);
  const initials = PROFILE.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <div className="ring h-28 w-28 shrink-0 sm:h-36 sm:w-36">
      <div className="h-full w-full">
        {ok ? (
          <img src={PROFILE.photo} alt={PROFILE.name} onError={() => setOk(false)} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-4xl font-extrabold acc">{initials}</div>
        )}
      </div>
    </div>
  );
}

function ResponseCard() {
  const rows = [
    ["acc", "GET /api/developers/pondit"],
    ["acc2", "HTTP/1.1 200 OK"],
    ["", "{"],
    ["", `  "name": "${PROFILE.name}",`],
    ["", '  "role": "Junior Backend Developer",'],
    ["", '  "stack": ["FastAPI", "PostgreSQL"],'],
    ["acc2", '  "open_to_work": true'],
    ["", "}"],
  ];
  const n = useLines(rows.length);
  return (
    <div className="surface mono w-[17.5rem] rounded-xl p-3 text-[11px] leading-relaxed shadow-xl sm:w-80 sm:text-xs">
      <div className="mb-2 flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-red-400" /><span className="h-2 w-2 rounded-full bg-yellow-400" /><span className="h-2 w-2 rounded-full bg-green-400" />
      </div>
      <div className="min-h-[8.5rem] whitespace-pre-wrap">
        {rows.slice(0, n).map(([c, t], i) => <div key={i} className={c}>{t}</div>)}
      </div>
    </div>
  );
}

function Section({ id, title, route, intro, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20">
      <Reveal>
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-3xl font-extrabold tracking-tight">{title}</h2>
          <span className="mono text-sm muted">{route}</span>
        </div>
        <div className="bar mt-3 h-1 w-16 rounded" style={{ background: "linear-gradient(90deg,var(--accent),var(--accent2))" }} />
        {intro && <p className="muted mt-3 max-w-xl">{intro}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function getBotAnswer(question) {
  const q = question.toLowerCase();
  if (/\b(hi|hello|hey|help)\b/.test(q)) {
    return "Hi! I can answer questions about HTML, Tailwind CSS, React, FastAPI, REST APIs, PostgreSQL, and Docker.";
  }
  if (/\b(html|semantic|form|accessibility)\b/.test(q)) {
    return "HTML provides the structure and meaning of a web page. Semantic elements like <main>, <nav>, and <button> make pages easier to navigate and more accessible.";
  }
  if (/\b(tailwind|css|style|responsive)\b/.test(q)) {
    return "Tailwind CSS is a utility-first CSS framework. You compose small classes in your markup to style layouts responsively without leaving the component.";
  }
  if (/\b(react|component|state|props|hook)\b/.test(q)) {
    return "React builds interfaces from reusable components. Props pass data into a component, while state (often managed with hooks such as useState) tracks data that changes over time.";
  }
  if (/\b(fastapi|pydantic|swagger|openapi)\b/.test(q)) {
    return "FastAPI is a Python framework for building APIs. It uses type hints and Pydantic for request validation, and generates interactive OpenAPI documentation automatically.";
  }
  if (/\b(rest|endpoint|http|api)\b/.test(q)) {
    return "A REST API exposes resources through HTTP endpoints. Common methods include GET to read, POST to create, PATCH/PUT to update, and DELETE to remove; status codes communicate the result.";
  }
  if (/\b(postgres|postgresql|sql|database|index|transaction)\b/.test(q)) {
    return "PostgreSQL is a relational database. Model related data with tables and constraints, use transactions for reliable multi-step changes, and add indexes for frequently queried columns when profiling shows a need.";
  }
  if (/\b(docker|container|compose|image)\b/.test(q)) {
    return "Docker packages an application and its dependencies into a container image so it can run consistently across environments. Docker Compose can define an app and services such as PostgreSQL together.";
  }
  if (/\b(backend|frontend|full.?stack|portfolio|pond(it)?|project|skill)\b/.test(q)) {
    return "This portfolio focuses on frontend work with HTML, Tailwind CSS and React, plus backend development with FastAPI, REST APIs, PostgreSQL and Docker.";
  }
  return "I can only help with this portfolio's development topics: HTML, Tailwind CSS, React, FastAPI, REST APIs, PostgreSQL and Docker. Try asking about one of those.";
}

function PortfolioBot() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! Ask me about HTML, Tailwind CSS, React, FastAPI, REST APIs, PostgreSQL or Docker." },
  ]);
  const list = useRef(null);
  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [messages, open]);
  const send = (value) => {
    const question = value.trim();
    if (!question) return;
    setMessages((items) => [...items, { from: "you", text: question }, { from: "bot", text: getBotAnswer(question) }]);
    setDraft("");
  };
  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      {open && (
        <section className="chat-panel surface mb-3 flex h-[min(31rem,calc(100vh-7rem))] w-[22rem] flex-col overflow-hidden rounded-2xl shadow-2xl" aria-label="Portfolio technology chatbot">
          <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--line)" }}>
            <div>
              <p className="font-bold">Developer Q&amp;A</p>
              <p className="mono muted text-xs">Ask about my tech stack</p>
            </div>
            <button type="button" className="btn btn-line !px-2 !py-1" onClick={() => setOpen(false)} aria-label="Close chatbot">×</button>
          </div>
          <div ref={list} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${index}-${message.from}`} className={`max-w-[90%] rounded-xl px-3 py-2 text-sm ${message.from === "you" ? "ml-auto" : ""}`} style={{
                background: message.from === "you" ? "var(--btn)" : "var(--surface)",
                color: message.from === "you" ? "var(--btntext)" : "var(--text)",
                border: message.from === "bot" ? "1px solid var(--line)" : "none",
              }}>{message.text}</div>
            ))}
          </div>
          <form className="flex gap-2 p-3" style={{ borderTop: "1px solid var(--line)" }} onSubmit={(event) => { event.preventDefault(); send(draft); }}>
            <input className="field min-w-0" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask a tech question..." aria-label="Your question" />
            <button type="submit" className="btn btn-main !px-3">Send</button>
          </form>
        </section>
      )}
      <button type="button" className="btn btn-main ml-auto flex items-center gap-2 rounded-full shadow-lg" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <span aria-hidden="true">✦</span>{open ? "Close chat" : "Ask the bot"}
      </button>
    </div>
  );
}

const TOKENS = [
  ["{ }", "6%", "8%"], ["</>", "48%", "4%"], ["SELECT *", "88%", "14%"], ["async def", "4%", "70%"],
  ["JWT", "52%", "88%"], ["pip install", "80%", "76%"], ["POST /", "30%", "40%"],
];

export default function App() {
  const [dark, toggle] = useTheme();
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const links = ["about", "backend", "skills", "projects", "contact"];
  const active = useActive(["home", ...links]);
  const pct = useScrollPct();
  const role = useTyper(PROFILE.roles);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&family=JetBrains+Mono:wght@400;600&display=swap";
    document.head.appendChild(l);
  }, []);

  const copyMail = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  const send = () => {
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };
  const themeBtn = (
    <button onClick={toggle} aria-label="Toggle dark mode" className="btn btn-line !px-3 !py-1.5">{dark ? "Light" : "Dark"}</button>
  );
  const marquee = [...SKILLS.Backend, ...SKILLS.Database, ...SKILLS.Frontend];

  return (
    <div className="page relative min-h-screen">
      <style>{STYLES}</style>
      <Background dark={dark} />
      <Cursor />
      <div className="relative z-10">
      <div className="fixed left-0 top-0 z-50 h-1" style={{ boxShadow: "0 0 12px var(--accent2)", width: `${pct}%`, background: "linear-gradient(90deg,var(--accent),var(--accent2))" }} />

      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur" style={{ background: "color-mix(in srgb, var(--bg) 85%, transparent)", borderBottom: "1px solid var(--line)" }}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="#home" className="mono font-bold">pondit<span className="acc flicker">.dev</span></a>
          <div className="hidden items-center gap-6 text-sm md:flex">
            {links.map((l) => (
              <a key={l} href={`#${l}`} className={`capitalize hover:underline ${active === l ? "acc font-bold" : ""}`}>{l}</a>
            ))}
            <a href={PROFILE.cv} download className="btn btn-line !py-1.5">CV</a>
            {themeBtn}
          </div>
          <div className="flex items-center gap-2 md:hidden">
            {themeBtn}
            <button onClick={() => setMenu(!menu)} className="btn btn-line !px-3 !py-1.5">{menu ? "Close" : "Menu"}</button>
          </div>
        </nav>
        {menu && (
          <div className="flex flex-col gap-3 px-6 py-4 text-sm md:hidden" style={{ borderTop: "1px solid var(--line)" }}>
            {links.map((l) => <a key={l} href={`#${l}`} onClick={() => setMenu(false)} className="capitalize">{l}</a>)}
            <a href={PROFILE.cv} download>Download CV</a>
          </div>
        )}
      </header>

      {/* Hero: photo + name together, 3D scene beside */}
      <div id="home" className="relative overflow-hidden">
        {TOKENS.map(([t, l, tp], i) => (
          <span key={t} className="float mono muted pointer-events-none absolute hidden text-xs opacity-40 md:block" style={{ left: l, top: tp, animationDelay: `${i * 0.7}s` }}>{t}</span>
        ))}
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <p className="mono muted mb-4 text-sm"><span className="acc2 flicker">pondit@dev</span>:<span className="acc">~/portfolio</span>$ whoami</p>
            <span className="lineb mono inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: "var(--accent2)" }} /> open_to_work = true
            </span>
            <div className="mt-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Avatar />
              <div>
                <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{PROFILE.name}</h1>
                <p className="mono acc caret mt-2 min-h-[1.75rem] text-sm font-semibold sm:text-lg">{role}</p>
              </div>
            </div>
            <p className="muted mt-6 max-w-lg">{PROFILE.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={PROFILE.cv} download className="btn btn-main">Download CV</a>
              <a href="#projects" className="btn btn-line">View projects</a>
              <a href="#contact" className="btn btn-line">Contact me</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">{SOCIALS.map((s) => <SocialLink key={s.id} s={s} />)}</div>
          </div>
          <div className="relative mx-auto h-[400px] w-full max-w-[460px] sm:h-[460px]" style={{ transform: "translateY(calc(var(--sy, 0) * 0.15px))" }}>
            <Scene3D dark={dark} />
            <div className="absolute -bottom-2 right-0 float"><ResponseCard /></div>
          </div>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="overflow-hidden py-3" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="marquee mono text-sm muted">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="mx-6 whitespace-nowrap">{t} <span className="acc2">/</span></span>
          ))}
        </div>
      </div>

      {/* About */}
      <Section id="about" title="About me" route="GET /about">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal from="left" className="muted space-y-4">
            {ABOUT.map((p) => <p key={p}>{p}</p>)}
            <ul className="mt-6 space-y-4 pl-5" style={{ borderLeft: "2px solid var(--line)" }}>
              {JOURNEY.map((j) => (
                <li key={j.what}>
                  <p className="acc text-xs font-bold">{j.when}</p>
                  <p className="font-bold" style={{ color: "var(--text)" }}>{j.what}</p>
                  <p className="text-sm">{j.sub}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal from="right" className="space-y-6">
            <div className="surface rounded-xl p-4">
              <p className="mono muted mb-2 text-xs">how my APIs work</p>
              <RequestFlow reduce={reduce} />
            </div>
            <div className="mono overflow-hidden rounded-xl text-slate-200" style={{ background: "var(--code)", border: "1px solid var(--line)" }}>
              <div className="px-4 py-2 text-xs text-slate-400" style={{ borderBottom: "1px solid var(--line)" }}>routers/posts.py</div>
              <pre className="overflow-x-auto p-4 text-xs leading-relaxed"><Code text={SNIPPET} /></pre>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="backend" title="Backend engineering" route="GET /backend" intro="Production-minded foundations for building APIs that are secure, maintainable and ready to grow.">
        <div className="grid gap-5 md:grid-cols-3">
          {BACKEND_FOCUS.map((item, index) => (
            <Reveal key={item.title} delay={index * 100} from="zoom" className="h-full">
              <article className="surface zap h-full rounded-xl p-5 transition hover:-translate-y-1">
                <span className="mono acc2 text-xs">0{index + 1} / ENGINEERING</span>
                <h3 className="mt-3 font-bold">{item.title}</h3>
                <p className="muted mt-2 text-sm">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="What I do" route="GET /skills" intro="The work I can take on, and the tools I use for it.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={i * 120} from="zoom" className="h-full">
              <div className="surface zap h-full rounded-xl p-5 transition hover:-translate-y-1">
                <h3 className="font-bold">{s.t}</h3>
                <p className="muted mt-2 text-sm">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {Object.entries(SKILLS).map(([g, items], gi) => (
            <Reveal key={g} delay={gi * 120} from={gi % 2 ? "right" : "left"}>
              <h3 className="acc mb-3 font-bold">{g}</h3>
              <ul className="flex flex-wrap gap-2">{items.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" route="GET /projects" intro="Each project is a working API with source code. Open the code to see the schema, routes and README.">
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 150} className="h-full"><article className="surface zap flex h-full flex-col rounded-xl p-6 transition hover:-translate-y-1">
              <h3 className="text-xl font-extrabold">{p.title}</h3>
              <p className="muted mt-2 text-sm">{p.desc}</p>
              <ul className="mt-4 list-inside list-disc space-y-1 text-sm">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="mono mt-4 space-y-1 rounded-lg p-3 text-xs" style={{ background: "var(--code)", color: "#e2e8f0" }}>
                {p.endpoints.map((e) => {
                  const [m, ...rest] = e.split(" ");
                  return <div key={e}><span style={{ color: m === "GET" ? "#19e6ff" : "#7b9bff" }} className="font-bold">{m}</span> {rest.join(" ")}</div>;
                })}
              </div>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs">{p.stack.map((t) => <li key={t} className="chip !px-2 !py-0.5 !text-xs">{t}</li>)}</ul>
              <div className="mt-5 flex gap-3">
                <a href={p.code} target="_blank" rel="noreferrer" className="btn btn-line !py-1.5">Source code</a>
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-main !py-1.5">Live demo</a>}
              </div>
            </article></Reveal>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Let's work together" route="POST /contact" intro="I'm looking for my first junior backend developer role. Send a message, or find me on these platforms.">
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal from="left">
            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${PROFILE.email}`} className="acc font-bold hover:underline">{PROFILE.email}</a>
              <button onClick={copyMail} className="btn btn-line !px-2 !py-1 !text-xs">{copied ? "Copied" : "Copy"}</button>
            </div>
            <p className="muted mt-2 text-sm">{PROFILE.location}</p>
            <div className="mt-6 flex flex-wrap gap-3">{SOCIALS.map((s) => <SocialLink key={s.id} s={s} big />)}</div>
            <a href={PROFILE.cv} download className="btn btn-main mt-8">Download CV</a>
          </Reveal>
          <Reveal from="right" className="space-y-3">
            <input className="field" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className="field" type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea className="field" rows={5} placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button onClick={send} className="btn btn-main">Send message</button>
          </Reveal>
        </div>
      </Section>

      <footer className="muted py-6 text-center text-sm" style={{ borderTop: "1px solid var(--line)" }}>
        © {new Date().getFullYear()} {PROFILE.name} · Built with React, Tailwind CSS and three.js
      </footer>
      <PortfolioBot />
      </div>
    </div>
  );
}
