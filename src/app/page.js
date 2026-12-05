'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import CursedMascot from '../components/CursedMascot';
import './handbook.css';

const samplePhotos = [
  { src: '/assets/cursed-cat.jpg', alt: 'Cursed cat' },
  { src: '/about-bg.jpg', alt: 'Paper background' },
  { src: '/faq-bg.jpg', alt: 'FAQ pattern' },
  { src: '/assets/about-unpolished.jpg', alt: 'Sketch design' },
  { src: '/assets/faq-unpolished.jpg', alt: 'Unpolished notes' },
  { src: '/generated.png', alt: 'YSWS art' }
];

export default function HandbookMainPage() {
  const [light, setLight] = useState(true);
  const [cursedMode, setCursedMode] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [runawayOffset, setRunawayOffset] = useState({ x: 0, y: 0 });
  const [chaseCount, setChaseCount] = useState(0);
  const runawayBtnRef = useRef(null);
  const runawayOffsetRef = useRef({ x: 0, y: 0 });
  const lastChaseRef = useRef(0);
  const [activePart, setActivePart] = useState('all');

  const [boxPadding, setBoxPadding] = useState(16);
  const [boxMargin, setBoxMargin] = useState(16);

  const [flexActive, setFlexActive] = useState(true);
  const [justifyType, setJustifyType] = useState('space-between');
  const [flexItems, setFlexItems] = useState(['Box 1 (Avatar)', 'Box 2 (Username)', 'Box 3 (Follow Btn)']);

  const [gridColumns, setGridColumns] = useState(3);
  const [layoutMode, setLayoutMode] = useState('grid');

  const [likeCount, setLikeCount] = useState(0);
  const [spamAlert, setSpamAlert] = useState(false);
  const [demoDark, setDemoDark] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    '@alex: this actually works lol',
    '@sam: wait flexbox makes so much sense now'
  ]);

  useEffect(() => {
    const origBg = document.body.style.backgroundColor;
    const origColor = document.body.style.color;
    if (light) {
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#111111';
    } else {
      document.body.style.backgroundColor = '#111111';
      document.body.style.color = '#eeeeee';
    }
    return () => {
      document.body.style.backgroundColor = origBg;
      document.body.style.color = origColor;
    };
  }, [light]);

  useEffect(() => {
    function onKeyDown(e) {
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === 'r' || e.key === 'R') {
        setFlipped(prev => !prev);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    function moveAwayFromMouse(clientX, clientY) {
      const el = runawayBtnRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - clientX;
      const dy = cy - clientY;
      const dist = Math.hypot(dx, dy);
      const triggerRadius = 115;

      if (dist < triggerRadius) {
        const angle = dist > 0.5 ? Math.atan2(dy, dx) : Math.random() * Math.PI * 2;
        const jump = 110;
        let nextX = runawayOffsetRef.current.x + Math.cos(angle) * jump;
        let nextY = runawayOffsetRef.current.y + Math.sin(angle) * jump;

        const maxX = Math.min(220, Math.max(90, window.innerWidth * 0.25));
        const maxY = 110;

        if (Math.abs(nextX) > maxX) {
          nextX = nextX > 0 ? -maxX * 0.7 : maxX * 0.7;
        }
        if (Math.abs(nextY) > maxY) {
          nextY = nextY > 0 ? -maxY * 0.7 : maxY * 0.7;
        }

        const updated = { x: Math.round(nextX), y: Math.round(nextY) };
        runawayOffsetRef.current = updated;
        setRunawayOffset(updated);
        const now = Date.now();
        if (now - lastChaseRef.current > 450) {
          lastChaseRef.current = now;
          setChaseCount(c => c + 1);
        }
      }
    }

    function onMouseMove(e) {
      moveAwayFromMouse(e.clientX, e.clientY);
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  function dodgeCursor() {
    const nextX = runawayOffsetRef.current.x >= 0 ? -150 : 150;
    const nextY = runawayOffsetRef.current.y >= 0 ? -75 : 75;
    const updated = { x: nextX, y: nextY };
    runawayOffsetRef.current = updated;
    setRunawayOffset(updated);
    setChaseCount(c => c + 1);
  }

  function handleLikeClick() {
    const next = likeCount + 1;
    setLikeCount(next);
    if (next === 10) {
      setSpamAlert(true);
    }
  }

  function handleAddFlexItem() {
    if (flexItems.length < 6) {
      setFlexItems(prev => [...prev, `Box ${prev.length + 1} (Tag)`]);
    }
  }

  function handleRemoveFlexItem() {
    if (flexItems.length > 2) {
      setFlexItems(prev => prev.slice(0, prev.length - 1));
    }
  }

  function handleAddComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments(prev => [...prev, `@you: ${commentText.trim()}`]);
    setCommentText('');
  }

  return (
    <div className={`site ${light ? 'light' : 'dark'} ${cursedMode ? 'cursed-wobble' : ''} ${flipped ? 'page-flipped' : ''}`}>
      <div className="wrap">
        <header className="header">
          <div className="topbar">
            <div>
              <a
                href="https://hackclub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hc-link"
              >
                <img src="/assets/hackclub-icon.svg" alt="Hack Club" />
                Hack Club
              </a>
              <span className="muted"> — club ysws · handbook &amp; program guide</span>
            </div>

            <div className="topbar-actions">
              <button
                type="button"
                className={cursedMode ? 'btn-red' : ''}
                onClick={() => setCursedMode(prev => !prev)}
              >
                {cursedMode ? 'cursed mode: on' : 'cursed mode: off'}
              </button>
              <button
                type="button"
                className={flipped ? 'btn-red' : ''}
                onClick={() => setFlipped(prev => !prev)}
                title="Or press R on your keyboard"
              >
                {flipped ? 'unflip (R)' : 'press R'}
              </button>
              <button
                type="button"
                onClick={() => setLight(prev => !prev)}
              >
                {light ? 'dark mode' : 'light mode'}
              </button>
            </div>
          </div>

          <h1>CURSED SOCIALS</h1>
          <p>
            <strong>Build a normal website first, then ruin it on purpose.</strong>{' '}
            Cursed Socials is a two-part Hack Club program where you learn real
            HTML, CSS, and JavaScript by building a social feed—and then adding
            deliberately cursed features like runaway buttons, falling text, and
            upside-down screens.
          </p>

          <blockquote className="goal">
            <strong>THE PROGRAM:</strong>{' '}
            <strong>Part 1</strong> — build a clean, working basic website.{' '}
            <strong>Part 2</strong> — add cursed features to that same site.
            Publish it on the Hack Club platform and your club earns{' '}
            <strong>15 to 50 coins</strong>.
          </blockquote>

          <div className="hero-cta-row">
            <Link href="/intro" className="btn-link">
              Part 1 Demo (Basic Site) -&gt;
            </Link>
            <Link href="/part-2" className="btn-link btn-link-outline">
              Part 2 Demo (Cursed Site) -&gt;
            </Link>
            <button
              ref={runawayBtnRef}
              type="button"
              tabIndex={-1}
              onMouseEnter={dodgeCursor}
              onPointerDown={dodgeCursor}
              onClick={dodgeCursor}
              style={{
                transform: `translate(${runawayOffset.x}px, ${runawayOffset.y}px)`,
                transition: 'transform 0.06s ease-out'
              }}
            >
              skip to free coins
            </button>
          </div>

          <nav className="nav">
            <a href="#how-it-works">how it works</a> ·{' '}
            <a href="#pdfs">starter pdfs</a> ·{' '}
            <a href="#part1">part 1: html &amp; css</a> ·{' '}
            <a href="#part2">part 2: flexbox &amp; grid</a> ·{' '}
            <a href="#part3">part 3: javascript</a> ·{' '}
            <Link href="/intro">part 1 demo</Link> ·{' '}
            <Link href="/part-2" className="accent">
              part 2 cursed demo
            </Link> ·{' '}
            <Link href="/guide">cursed tricks guide</Link>
          </nav>
        </header>

        <hr />

        <main>
          <section id="how-it-works">
            <h2>How the Two Parts Work</h2>
            <p>
              You do not need React, frameworks, or prior coding experience.
              Follow the tutorials below, build your Part 1 site, then upgrade
              it for Part 2:
            </p>
            <ol>
              <li>
                <strong>Part 1 (Basic Website):</strong> Make a working HTML,
                CSS, and basic JS site (like a mini social feed, fan shrine, or
                personal homepage).{' '}
                <Link href="/intro">See the Part 1 Demo Site -&gt;</Link>
              </li>
              <li>
                <strong>Part 2 (Make It Cursed):</strong> Keep your Part 1
                layout, but add at least one intentional cursed mechanic—buttons
                that dodge the mouse, gravity that drops your text, or pressing{' '}
                <code>R</code> to flip the screen.{' '}
                <Link href="/part-2">See the Part 2 Cursed Site -&gt;</Link>
              </li>
              <li>
                <strong>Ship &amp; Earn Coins:</strong> Host your files on
                Netlify Drop or GitHub Pages, submit your link on the club
                platform, and earn <strong>15–50 coins</strong> for your club.
              </li>
            </ol>
          </section>

          <hr />

          <section id="pdfs">
            <h2>Step 1: Grab the 3 Beginner PDFs</h2>
            <p>
              Read through the illustrated PDF guides or test the live interactive
              examples right below them:
            </p>
            <ul>
              <li>
                <a
                  href="/part-1-guide.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>Part 1: HTML &amp; CSS Basics (8 pages)</strong>
                </a>{' '}
                — 2-minute setup, 7 essential tags, box model with bubble wrap.
              </li>
              <li>
                <a
                  href="/part-2-guide.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>Part 2: Flexbox &amp; CSS Grid (6 pages)</strong>
                </a>{' '}
                — Stop stacking everything like pancakes. Side-by-side rows,
                photo grids, sidebars.
              </li>
              <li>
                <a
                  href="/part-3-guide.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>Part 3: JavaScript &amp; Shipping (5 pages)</strong>
                </a>{' '}
                — Like counters, one-click dark mode, live comments, and
                deploying on Netlify Drop.
              </li>
            </ul>

            <div className="btn-group">
              <span className="muted">Filter live demos:</span>
              <button
                type="button"
                className={activePart === 'all' ? 'btn-red' : ''}
                onClick={() => setActivePart('all')}
              >
                show all
              </button>
              <button
                type="button"
                className={activePart === 'part1' ? 'btn-red' : ''}
                onClick={() => setActivePart('part1')}
              >
                part 1
              </button>
              <button
                type="button"
                className={activePart === 'part2' ? 'btn-red' : ''}
                onClick={() => setActivePart('part2')}
              >
                part 2
              </button>
              <button
                type="button"
                className={activePart === 'part3' ? 'btn-red' : ''}
                onClick={() => setActivePart('part3')}
              >
                part 3
              </button>
            </div>
          </section>

          <hr />

          {(activePart === 'all' || activePart === 'part1') && (
            <section id="part1">
              <h2>Tutorial 1: HTML &amp; CSS Basics</h2>
              <h3>Demo 1: The Box Model Visualizer</h3>
              <p>
                From page 5: In CSS, every single element is a box. Content is
                the Polaroid picture, Padding is the bubble wrap inside, Border
                is the cardboard walls, and Margin is the space pushing other
                boxes away.
              </p>

              <div className="slider-row">
                <label>
                  Padding (bubble wrap): {boxPadding}px
                  <input
                    type="range"
                    min="4"
                    max="40"
                    value={boxPadding}
                    onChange={e => setBoxPadding(Number(e.target.value))}
                  />
                </label>

                <label>
                  Margin (space outside): {boxMargin}px
                  <input
                    type="range"
                    min="0"
                    max="40"
                    value={boxMargin}
                    onChange={e => setBoxMargin(Number(e.target.value))}
                  />
                </label>
              </div>

              <div className="btn-group">
                <span className="muted">Presets:</span>
                <button
                  type="button"
                  onClick={() => { setBoxPadding(8); setBoxMargin(8); }}
                >
                  Compact (8px)
                </button>
                <button
                  type="button"
                  onClick={() => { setBoxPadding(16); setBoxMargin(16); }}
                >
                  Default (16px)
                </button>
                <button
                  type="button"
                  onClick={() => { setBoxPadding(32); setBoxMargin(24); }}
                >
                  Roomy (32px)
                </button>
              </div>

              <div className="box-preview">
                <div
                  className="box-margin"
                  style={{ padding: `${boxMargin}px` }}
                >
                  <div
                    className="box-padding"
                    style={{ padding: `${boxPadding}px` }}
                  >
                    <div className="box-content">
                      <strong>Polaroid Content</strong>
                      <div className="muted">@you: hello from html!</div>
                    </div>
                  </div>
                </div>
              </div>

              <pre>{`.post {
  padding: ${boxPadding}px;
  margin: ${boxMargin}px auto;
  border: 2px solid #ec3750;
}`}</pre>
            </section>
          )}

          {(activePart === 'all' || activePart === 'part1') && (activePart === 'all' || activePart === 'part2') && <hr />}

          {(activePart === 'all' || activePart === 'part2') && (
            <section id="part2">
              <h2>Tutorial 2: Flexbox &amp; CSS Grid</h2>
              <h3>Demo 2: Flexbox Side-by-Side</h3>
              <p>
                Browsers naturally stack elements like pancakes. Toggle{' '}
                <code>display: flex</code> to see how items snap into a
                horizontal row:
              </p>

              <div className="btn-group">
                <button
                  type="button"
                  className={flexActive ? 'btn-red' : ''}
                  onClick={() => setFlexActive(true)}
                >
                  display: flex (row)
                </button>
                <button
                  type="button"
                  className={!flexActive ? 'btn-red' : ''}
                  onClick={() => setFlexActive(false)}
                >
                  display: block (stacked)
                </button>

                {flexActive && (
                  <select
                    value={justifyType}
                    onChange={e => setJustifyType(e.target.value)}
                  >
                    <option value="space-between">justify-content: space-between</option>
                    <option value="center">justify-content: center</option>
                    <option value="flex-start">justify-content: flex-start</option>
                    <option value="flex-end">justify-content: flex-end</option>
                  </select>
                )}

                {flexActive && (
                  <>
                    <button
                      type="button"
                      onClick={handleAddFlexItem}
                      disabled={flexItems.length >= 6}
                    >
                      + Add box
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveFlexItem}
                      disabled={flexItems.length <= 2}
                    >
                      - Remove
                    </button>
                  </>
                )}
              </div>

              <div
                className="flex-stage"
                style={{
                  display: flexActive ? 'flex' : 'block',
                  justifyContent: flexActive ? justifyType : 'initial',
                  alignItems: 'center',
                  gap: flexActive ? '12px' : '8px'
                }}
              >
                {flexItems.map((item, idx) => (
                  <div key={idx} className="flex-item">
                    {item}
                  </div>
                ))}
              </div>

              <pre>{flexActive ? `.navbar {
  display: flex;
  justify-content: ${justifyType};
  align-items: center;
  gap: 12px;
}` : `.navbar {
  display: block;
}`}</pre>

              <h3>Demo 3: CSS Grid (Real Photo Feed vs Discord Layout)</h3>
              <p>
                Use CSS Grid when you need rows and columns. Toggle between a
                real 3-column photo grid and a 2-column sidebar:
              </p>

              <div className="btn-group">
                <button
                  type="button"
                  className={layoutMode === 'grid' && gridColumns === 3 ? 'btn-red' : ''}
                  onClick={() => { setLayoutMode('grid'); setGridColumns(3); }}
                >
                  Instagram 3-Col Grid
                </button>
                <button
                  type="button"
                  className={layoutMode === 'grid' && gridColumns === 2 ? 'btn-red' : ''}
                  onClick={() => { setLayoutMode('grid'); setGridColumns(2); }}
                >
                  2-Column Grid
                </button>
                <button
                  type="button"
                  className={layoutMode === 'grid' && gridColumns === 4 ? 'btn-red' : ''}
                  onClick={() => { setLayoutMode('grid'); setGridColumns(4); }}
                >
                  4-Column Grid
                </button>
                <button
                  type="button"
                  className={layoutMode === 'sidebar' ? 'btn-red' : ''}
                  onClick={() => setLayoutMode('sidebar')}
                >
                  Discord Sidebar (140px + 1fr)
                </button>
              </div>

              {layoutMode === 'grid' ? (
                <div
                  className="insta-grid"
                  style={{ gridTemplateColumns: `repeat(${gridColumns}, 1fr)` }}
                >
                  {samplePhotos.map((photo, i) => (
                    <div key={i} className="grid-cell-photo">
                      <img src={photo.src} alt={photo.alt} className="insta-img" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="discord-layout">
                  <div className="discord-sidebar">
                    <strong># Sidebar (140px)</strong>
                    <div className="muted"># general</div>
                    <div className="muted"># memes</div>
                    <div className="muted"># cursed-ideas</div>
                  </div>
                  <div className="discord-main">
                    <strong>Main Feed (takes remaining space)</strong>
                    <div>Post 1: Just deployed my first site!</div>
                    <div>Post 2: Flexbox makes sense now.</div>
                  </div>
                </div>
              )}

              <pre>{layoutMode === 'grid' ? `.photo-grid {
  display: grid;
  grid-template-columns: repeat(${gridColumns}, 1fr);
  gap: 8px;
}` : `.app-layout {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 12px;
}`}</pre>
            </section>
          )}

          {(activePart === 'all' || activePart === 'part2') && (activePart === 'all' || activePart === 'part3') && <hr />}

          {(activePart === 'all' || activePart === 'part3') && (
            <section id="part3">
              <h2>Tutorial 3: JavaScript &amp; Shipping</h2>
              <h3>Demo 4: Like Counter (with spam alert)</h3>
              <p>
                A simple click event listener that updates text on the screen.
                Click 10 times for the spam warning:
              </p>

              <div className="btn-group">
                <button
                  type="button"
                  onClick={handleLikeClick}
                  className={likeCount > 0 ? 'btn-red' : ''}
                >
                  Like ({likeCount})
                </button>
                {likeCount > 0 && (
                  <button
                    type="button"
                    onClick={() => { setLikeCount(0); setSpamAlert(false); }}
                  >
                    Reset
                  </button>
                )}
                <span className="muted">
                  clicked {likeCount} times · click 10 times for easter egg
                </span>
              </div>

              {spamAlert && (
                <div className="alert-box">
                  <span>
                    <strong>Easter Egg Triggered:</strong> &quot;bro stop liking your own post&quot;
                  </span>
                  <button
                    type="button"
                    onClick={() => setSpamAlert(false)}
                  >
                    dismiss
                  </button>
                </div>
              )}

              <pre>{`let likes = 0;
const likeBtn = document.getElementById("like-btn");

likeBtn.addEventListener("click", function () {
  likes = likes + 1;
  likeBtn.textContent = "Like (" + likes + ")";

  if (likes === 10) {
    alert("bro stop liking your own post");
  }
});`}</pre>

              <h3>Demo 5: One-Click Dark Mode Toggle</h3>
              <p>
                Toggles a <code>.dark</code> class with four lines of JavaScript.
                Click below to see the card invert its colors live:
              </p>

              <div className="btn-group">
                <button
                  type="button"
                  onClick={() => setDemoDark(prev => !prev)}
                  className={demoDark ? 'btn-red' : ''}
                >
                  {demoDark ? 'Active: Dark Theme (click to switch)' : 'Active: Light Theme (click to switch)'}
                </button>
                <span className="muted">
                  state: <code>{demoDark ? 'class="dark"' : 'class="light"'}</code>
                </span>
              </div>

              <div className="theme-demo-wrapper">
                <div className={`theme-card ${demoDark ? 'dark-theme' : 'light-theme'}`}>
                  <div className="theme-card-header">
                    <strong>@priyanshu</strong> · post · {demoDark ? 'dark mode' : 'light mode'}
                  </div>
                  <p>
                    Hello! This card uses background and text colors that flip
                    instantly when the <code>.dark</code> class is added.
                  </p>
                  <button type="button" className="theme-card-btn">
                    Sample Button
                  </button>
                </div>
              </div>

              <pre>{`const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});`}</pre>

              <h3>Demo 6: Live In-Browser Comments</h3>
              <p>
                Type something and press Post. JavaScript creates a new{' '}
                <code>&lt;p&gt;</code> element and appends it to the list:
              </p>

              <form onSubmit={handleAddComment} className="comment-form">
                <input
                  type="text"
                  placeholder="say something..."
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  className="comment-input"
                />
                <button type="submit" className="btn-red">
                  Post
                </button>
                {comments.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setComments([])}
                  >
                    Clear
                  </button>
                )}
              </form>

              <div className="comment-list">
                <div className="muted" style={{ marginBottom: '6px' }}>
                  Live comments ({comments.length}):
                </div>
                {comments.map((c, i) => (
                  <div key={i} className="comment-item">
                    {c}
                  </div>
                ))}
              </div>

              <pre>{`const input = document.getElementById("comment-input");
const postBtn = document.getElementById("post-btn");
const list = document.getElementById("comments-list");

postBtn.addEventListener("click", function () {
  if (input.value === "") return;
  const newComment = document.createElement("p");
  newComment.textContent = "@you: " + input.value;
  list.appendChild(newComment);
  input.value = "";
});`}</pre>
            </section>
          )}

          <hr />

          <section>
            <h2>See the Live Examples (Part 1 -&gt; Part 2)</h2>
            <p>
              Finished the tutorials? Check out the clean{' '}
              <strong>Part 1 Demo Site</strong> to see what your starter project
              looks like, then open <strong>Part 2</strong> to see how cursed
              features transform it.
            </p>
            <p className="actions">
              <Link href="/intro" className="btn-link">
                Open Part 1 Demo Site -&gt;
              </Link>{' '}
              <Link href="/part-2" className="btn-link">
                Open Part 2: Cursed Socials -&gt;
              </Link>{' '}
              <Link href="/guide">Cursed Tricks Guide -&gt;</Link>
            </p>
          </section>
        </main>

        <hr />

        <footer className="footer">
          <p>
            <strong>Cursed Socials</strong> — a Hack Club YSWS by Priyanshu
            Singh
          </p>
          <p>
            <a
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              hackclub.com
            </a>{' '}
            ·{' '}
            <a
              href="https://hackclub.enterprise.slack.com/archives/C0CDPQX3YT0"
              target="_blank"
              rel="noopener noreferrer"
            >
              #cursed-socials slack
            </a>{' '}
            · <Link href="/intro">part 1 demo</Link> ·{' '}
            <Link href="/part-2">part 2 cursed</Link> ·{' '}
            <Link href="/guide">cursed tricks guide</Link>
          </p>
        </footer>
      </div>

      <CursedMascot
        chaseCount={chaseCount}
        flipped={flipped}
        cursedMode={cursedMode}
        likeCount={likeCount}
        commentCount={comments.length}
      />
    </div>
  );
}
