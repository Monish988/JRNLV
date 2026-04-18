import React, { useEffect } from 'react';
import { SVGFollower } from '../components/ui/svg-follower';
import { Marquee } from '../components/ui/marquee';
import { BookOpen, BarChart2, Shield, ArrowRight, CheckCircle2, MessageSquare, Activity, Zap, ChevronDown, ChevronUp, Heart, ExternalLink } from 'lucide-react';
import { useState } from 'react';

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

const testimonials = [
  {
    name: 'Ava Green',
    username: '@ava',
    body: 'Aura helped me understand my stress triggers at work. The insights are surprisingly accurate.',
    img: 'https://randomuser.me/api/portraits/women/32.jpg',
    country: '🇦🇺 Australia',
  },
  {
    name: 'Ana Miller',
    username: '@ana',
    body: 'The mood calendar is really useful. I can finally see my patterns over time.',
    img: 'https://randomuser.me/api/portraits/women/68.jpg',
    country: '🇩🇪 Germany',
  },
  {
    name: 'Mateo Rossi',
    username: '@mat',
    body: 'The suggestions when I feel anxious are genuinely helpful. Simple but effective.',
    img: 'https://randomuser.me/api/portraits/men/51.jpg',
    country: '🇮🇹 Italy',
  },
  {
    name: 'Maya Patel',
    username: '@maya',
    body: 'Setup took 30 seconds and I was journaling immediately. Really clean design.',
    img: 'https://randomuser.me/api/portraits/women/53.jpg',
    country: '🇮🇳 India',
  },
  {
    name: 'Noah Smith',
    username: '@noah',
    body: 'Best mood tracking app I have tried. It feels thoughtful, not robotic.',
    img: 'https://randomuser.me/api/portraits/men/33.jpg',
    country: '🇺🇸 USA',
  },
  {
    name: 'Lucas Stone',
    username: '@luc',
    body: 'The tag analysis helped me discover that finances were my hidden stressor.',
    img: 'https://randomuser.me/api/portraits/men/22.jpg',
    country: '🇫🇷 France',
  },
  {
    name: 'Haruto Sato',
    username: '@haru',
    body: 'Works great on mobile. I journal every morning on my commute.',
    img: 'https://randomuser.me/api/portraits/men/85.jpg',
    country: '🇯🇵 Japan',
  },
  {
    name: 'Emma Lee',
    username: '@emma',
    body: 'Love the small details — the mood graph updating, the gentle suggestions. Very well done.',
    img: 'https://randomuser.me/api/portraits/women/45.jpg',
    country: '🇨🇦 Canada',
  },
  {
    name: 'Carlos Ray',
    username: '@carl',
    body: 'The coping ideas are actually relevant to what I wrote. Not the generic stuff you find everywhere.',
    img: 'https://randomuser.me/api/portraits/men/61.jpg',
    country: '🇪🇸 Spain',
  },
];

function TestimonialCard({ img, name, username, body, country }) {
  return (
    <div className="testimonial-card" style={{ transformStyle: 'preserve-3d' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <img
          src={img}
          alt={name}
          style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--accent)' }}
        />
        <div>
          <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {name} <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>{country}</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent)', opacity: 0.8 }}>{username}</div>
        </div>
      </div>
      <blockquote style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>
        "{body}"
      </blockquote>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div 
      style={{ 
        borderBottom: '1px solid var(--surface-border)', 
        cursor: 'pointer', 
        textAlign: 'left' 
      }}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div style={{ padding: '1.25rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ fontSize: '1rem', margin: 0, color: 'var(--text-main)', fontFamily: 'var(--font-primary)', fontWeight: 500 }}>{question}</h4>
        {isOpen ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
      </div>
      {isOpen && (
        <div style={{ paddingBottom: '1.25rem', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
          {answer}
        </div>
      )}
    </div>
  );
}

const faqs = [
  {
    question: "Is my journal data private?",
    answer: "Yes. Your data is encrypted and stored securely. We never sell your data to anyone. Your entries are accessible only by you."
  },
  {
    question: "How good is the mood analysis?",
    answer: "Aura uses modern language understanding to identify emotions and patterns in your writing. It's not a replacement for therapy, but it's very effective at spotting trends and triggers you might miss."
  },
  {
    question: "Is Aura free to use?",
    answer: "Yes. Mood tracking and basic insights are free. We offer a premium option for deeper analytics if you want them."
  },
  {
    question: "Does this replace therapy?",
    answer: "No. Aura is a daily self-care tool. It's meant to complement professional support, not replace it."
  }
];

export default function LandingPage({ onNavToLogin, onNavToSignup }) {
  useScrollReveal();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-color)', position: 'relative', color: 'var(--text-main)' }}>

      {/* Cursor trail */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1, opacity: 0.3, pointerEvents: 'none' }}>
        <SVGFollower colors={["#38bdf8", "#22d3ee", "#34d399", "#0ea5e9", "#06b6d4"]} />
      </div>

      {/* Header */}
      <header style={{ position: 'relative', zIndex: 10, padding: '1rem clamp(1rem, 5vw, 4rem)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', borderBottom: '1px solid var(--surface-border)', background: 'rgba(10, 14, 20, 0.8)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpen size={22} color="var(--accent)" />
          <h1 style={{ fontSize: '1.3rem', margin: 0, color: 'var(--text-main)', letterSpacing: '-0.5px' }}>Aura</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <button onClick={onNavToLogin} className="btn-secondary" style={{ padding: '8px 18px', fontSize: '0.9rem' }}>Sign in</button>
          <button onClick={onNavToSignup} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.9rem' }}>Get started</button>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Hero */}
        <section style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 2rem', maxWidth: '700px' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 500, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>
            A journal that listens back
          </p>
          <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', lineHeight: 1.1, marginBottom: '1.5rem', color: 'var(--text-main)' }}>
            Keep track of how you feel.
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '520px', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Write down what's on your mind. Aura spots patterns in your mood, highlights triggers, and suggests ways to feel better — all in a private journal.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button onClick={onNavToSignup} className="btn-primary" style={{ fontSize: '1rem', padding: '14px 28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Start writing <ArrowRight size={18} />
            </button>
            <button onClick={onNavToLogin} className="btn-secondary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
              Sign in
            </button>
          </div>

          {/* Stats */}
          <div style={{ marginTop: '5rem', display: 'flex', gap: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { value: '100K+', label: 'Moods tracked' },
              { value: '4.9/5', label: 'Rating' },
              { value: '50K+', label: 'Monthly users' },
              { value: '100%', label: 'Private' },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-main)' }}>{stat.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="reveal-on-scroll" style={{ maxWidth: '1100px', width: '100%', padding: '6rem 2rem 4rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>What Aura does for you</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>Simple tools that help you understand yourself better, one entry at a time.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <BarChart2 size={24} color="var(--accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Understand your patterns</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                Aura reads the feeling behind your words and shows you trends over days, weeks, and months.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
              <Activity size={24} color="var(--accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>See your mood over time</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                Interactive charts and calendars that make it easy to spot what's helping you and what's not.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
              <Shield size={24} color="var(--accent)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Completely private</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                Your journal stays yours. No tracking, no ads, no data selling. Your thoughts are for you alone.
              </p>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="reveal-on-scroll" style={{ maxWidth: '1000px', width: '100%', padding: '6rem 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>How it works</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Three steps. That's it.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2.5rem' }}>
            {[
              { icon: MessageSquare, num: '1', title: 'Write', desc: "Just say what's on your mind. No structure needed — write however you want." },
              { icon: Activity, num: '2', title: 'Analyze', desc: 'Aura reads your entry for emotions, stress levels, and recurring themes.' },
              { icon: Zap, num: '3', title: 'Grow', desc: 'Get practical suggestions and watch your emotional trends improve over time.' },
            ].map(step => {
              const Icon = step.icon;
              return (
                <div key={step.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{ 
                    width: '52px', height: '52px', borderRadius: '50%', 
                    background: 'var(--accent-light)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                    marginBottom: '1.25rem' 
                  }}>
                    <Icon size={22} color="var(--accent)" />
                  </div>
                  <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{step.num}. {step.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{step.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Feature Spotlight */}
        <section className="reveal-on-scroll" style={{ maxWidth: '1100px', width: '100%', padding: '6rem 2rem', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <p style={{ color: 'var(--accent)', fontWeight: 500, fontSize: '0.85rem', marginBottom: '0.75rem' }}>Mood analysis</p>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem', lineHeight: 1.2 }}>It reads between the lines.</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              Unlike a regular journal, Aura recognises frustration, hope, and worry in your writing. Think of it as a mirror for your emotional patterns.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
              {[
                'Spots emotional patterns over time',
                'Suggests coping strategies based on what you wrote',
                'Keeps everything on your device'
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                  <CheckCircle2 size={16} color="var(--accent)" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ flex: 1.2, minWidth: '300px' }}>
            <img 
              src="/images/ai-analysis.png" 
              alt="Mood analysis view" 
              style={{ width: '100%', borderRadius: '12px', border: '1px solid var(--surface-border)', boxShadow: 'var(--shadow-md)' }}
            />
          </div>
        </section>

        {/* Testimonials Matrix */}
        <section className="reveal-on-scroll" style={{ width: '100%', padding: '6rem 0', overflow: 'hidden', position: 'relative' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem', padding: '0 2rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.75rem', fontWeight: 700 }}>People seem to like it</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Used by thousands of people to find clarity.</p>
          </div>
          
          <div className="perspective-container" style={{ minHeight: '450px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="tilted-marquee-wrapper" style={{ width: '100%', margin: '0 auto' }}>
              {/* Row 1: Left to Right */}
              <Marquee repeat={4} pauseOnHover style={{ '--duration': '60s', '--gap': '2rem', marginBottom: '2rem', overflow: 'visible' }}>
                {testimonials.map((review) => (
                  <TestimonialCard key={review.username} {...review} />
                ))}
              </Marquee>
              
              {/* Row 2: Right to Left (Reverse) */}
              <Marquee repeat={4} reverse pauseOnHover style={{ '--duration': '75s', '--gap': '2rem', marginBottom: '2rem', overflow: 'visible' }}>
                {testimonials.slice().reverse().map((review) => (
                  <TestimonialCard key={review.username + '-rev'} {...review} />
                ))}
              </Marquee>

              {/* Row 3: Left to Right (Faster) */}
              <Marquee repeat={4} pauseOnHover style={{ '--duration': '50s', '--gap': '2rem', overflow: 'visible' }}>
                {[...testimonials.slice(4), ...testimonials.slice(0, 4)].map((review) => (
                  <TestimonialCard key={review.username + '-shuf'} {...review} />
                ))}
              </Marquee>
            </div>
          </div>
          
          {/* Faded edges to enhance 3D depth */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '20%', height: '100%', background: 'linear-gradient(to right, var(--bg-color), transparent)', zIndex: 5, pointerEvents: 'none' }}></div>
          <div style={{ position: 'absolute', top: 0, right: 0, width: '20%', height: '100%', background: 'linear-gradient(to left, var(--bg-color), transparent)', zIndex: 5, pointerEvents: 'none' }}></div>
        </section>

        {/* CTA */}
        <section className="reveal-on-scroll" style={{ maxWidth: '600px', width: '100%', padding: '6rem 2rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            Ready to start?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.7 }}>
            Join thousands of people who've started paying more attention to how they feel. It's free.
          </p>
          <button onClick={onNavToSignup} className="btn-primary" style={{ fontSize: '1rem', padding: '14px 32px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Get started free <ArrowRight size={18} />
          </button>
        </section>

        {/* FAQ */}
        <section className="reveal-on-scroll" style={{ maxWidth: '700px', width: '100%', padding: '4rem 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Common questions</h2>
            <p style={{ color: 'var(--text-muted)' }}>Everything you need to know.</p>
          </div>
          <div style={{ borderTop: '1px solid var(--surface-border)' }}>
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} {...faq} />
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="reveal-on-scroll" style={{ width: '100%', padding: '5rem 2rem', borderTop: '1px solid var(--surface-border)' }}>
          <div className="glass-panel" style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '280px' }}>
              <h2 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>Stay in the loop</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Monthly tips and product updates. No spam.</p>
            </div>
            <div style={{ flex: 1, minWidth: 'min(100%, 280px)', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <input 
                type="email" 
                placeholder="you@example.com" 
                style={{ flex: '1 1 200px', minWidth: 0, padding: '12px 16px' }}
              />
              <button type="button" className="btn-primary" style={{ padding: '12px 20px', fontSize: '0.9rem', flex: '0 1 auto' }}>Subscribe</button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="landing-footer">
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <BookOpen size={16} color="var(--accent)" />
            <span style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '1rem' }}>Aura</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="#">Features</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
            <a href="#">Blog</a>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} Aura. Built with care by Monish.
          </p>
        </div>
      </footer>

    </div>
  );
}
