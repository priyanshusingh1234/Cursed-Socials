'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import './intro.css';

const starterPosts = [
  {
    id: 1,
    author: '@priyanshu',
    time: 'just now',
    text: 'Built my Part 1 social feed using plain HTML, CSS, and 15 lines of JavaScript. No frameworks needed.',
    likes: 4,
    liked: false
  },
  {
    id: 2,
    author: '@alex',
    time: '12 mins ago',
    text: 'Tip: Use Flexbox for the top navbar and CSS Grid for your photo gallery. Check the main handbook if you get stuck!',
    likes: 9,
    liked: false
  }
];

export default function PartOneDemoPage() {
  const [light, setLight] = useState(true);
  const [posts, setPosts] = useState(starterPosts);
  const [newPostText, setNewPostText] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevColor = document.body.style.color;
    document.body.style.backgroundColor = light ? '#ffffff' : '#111111';
    document.body.style.color = light ? '#111111' : '#eeeeee';
    return () => {
      document.body.style.backgroundColor = prevBg;
      document.body.style.color = prevColor;
    };
  }, [light]);

  function toggleLike(id) {
    setPosts(prev =>
      prev.map(p => {
        if (p.id !== id) return p;
        return {
          ...p,
          liked: !p.liked,
          likes: p.liked ? p.likes - 1 : p.likes + 1
        };
      })
    );
  }

  function handleCreatePost(e) {
    e.preventDefault();
    const trimmed = newPostText.trim();
    if (!trimmed) return;
    setPosts(prev => [
      {
        id: Date.now(),
        author: '@you',
        time: 'just now',
        text: trimmed,
        likes: 0,
        liked: false
      },
      ...prev
    ]);
    setNewPostText('');
    setStatusMsg('Posted! This is how your Part 1 feed works before Part 2.');
  }

  return (
    <div className={`site ${light ? 'light' : 'dark'}`}>
      <div className="demo-banner">
        <div className="wrap demo-banner-inner">
          <span>
            <strong>PART 1 DEMO:</strong> This is an example of the clean, basic
            website you build after the tutorial.
          </span>
          <div className="demo-banner-links">
            <Link href="/">← Back to Handbook</Link>
            <Link href="/part-2" className="accent">
              See Part 2 (Cursed Version) →
            </Link>
          </div>
        </div>
      </div>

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
              <span className="muted"> — part 1 example site</span>
            </div>

            <button
              type="button"
              onClick={() => setLight(prev => !prev)}
            >
              {light ? 'dark mode' : 'light mode'}
            </button>
          </div>

          <h1>CURSED SOCIALS</h1>
          <p>
            A clean, working social feed built with basic HTML, CSS, and simple
            JavaScript—no cursed features yet.
          </p>

          <nav className="nav">
            <a href="#feed">feed</a> ·{' '}
            <a href="#gallery">photos</a> ·{' '}
            <a href="#files">how this is built</a> ·{' '}
            <Link href="/">handbook</Link> ·{' '}
            <Link href="/part-2" className="accent">
              upgrade to part 2 (cursed)
            </Link>
          </nav>
        </header>

        <hr />

        <main>
          <section id="feed">
            <h2>Live Feed Demo</h2>
            <form onSubmit={handleCreatePost} className="post-composer">
              <input
                type="text"
                placeholder="Write a normal post..."
                value={newPostText}
                onChange={e => setNewPostText(e.target.value)}
                className="composer-input"
              />
              <button type="submit" className="btn-red">
                Post
              </button>
            </form>
            {statusMsg && <p className="muted">{statusMsg}</p>}

            {posts.map(post => (
              <div key={post.id} className="demo-post">
                <p className="post-meta">
                  <strong>{post.author}</strong> · {post.time}
                </p>
                <p>{post.text}</p>
                <button
                  type="button"
                  onClick={() => toggleLike(post.id)}
                  className={post.liked ? 'btn-red' : ''}
                >
                  {post.liked ? 'liked!' : 'like'} ({post.likes})
                </button>
              </div>
            ))}
          </section>

          <hr />

          <section id="gallery">
            <h2>Simple 3-Column Photo Grid</h2>
            <p>
              Built using <code>display: grid</code> and{' '}
              <code>grid-template-columns: repeat(3, 1fr)</code> from Tutorial 2:
            </p>
            <div className="simple-photo-grid">
              <img src="/assets/cursed-cat.jpg" alt="Cursed cat" />
              <img src="/about-bg.jpg" alt="Notebook paper sketch" />
              <img src="/generated.png" alt="Hack Club sketch" />
            </div>
          </section>

          <hr />

          <section id="files">
            <h2>The 3 Files Behind This Demo</h2>
            <p>
              Every Part 1 project only needs three files in a folder on your
              desktop, then you drag that folder to{' '}
              <a
                href="https://app.netlify.com/drop"
                target="_blank"
                rel="noopener noreferrer"
              >
                app.netlify.com/drop
              </a>
              .
            </p>
            <pre>{`my-part-1-site/
├── index.html   (headings, feed posts, buttons)
├── style.css    (colors, spacing, 3-column grid)
└── script.js    (like counter + posting new text)`}</pre>
          </section>

          <hr />

          <section>
            <h2>Ready for Part 2?</h2>
            <p>
              Once your basic site works, keep the same layout and add cursed
              features—runaway buttons, falling text, and upside-down screens.
            </p>
            <p className="actions">
              <Link href="/part-2" className="btn-link">
                See Part 2: Cursed Socials -&gt;
              </Link>{' '}
              <Link href="/">Back to Main Handbook</Link>
            </p>
          </section>
        </main>

        <hr />

        <footer className="footer">
          <p>
            <strong>Cursed Socials (Part 1 Demo)</strong> — a Hack Club YSWS by
            Priyanshu Singh
          </p>
          <p>
            <Link href="/">main handbook</Link> ·{' '}
            <Link href="/part-2">part 2 (cursed)</Link> ·{' '}
            <Link href="/guide">cursed tricks guide</Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
