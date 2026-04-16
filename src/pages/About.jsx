import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Brain, Zap, ShieldCheck, Trophy } from 'lucide-react';

const popTextVariant = {
  hidden: { scale: 0.5, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 12, mass: 0.5 } }
};

const flipVariant = {
  hidden: { rotateY: 90, opacity: 0, scale: 0.8 },
  visible: { rotateY: 0, opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 80, damping: 10 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const gamesList = [
  { name: 'Tic-Tac-Toe', iconImg: '/tictactoe_thumb.png', img: '/tictactoe_preview.png', desc: 'Classic strategic multiplayer duel.' },
  { name: 'Snake Game', iconImg: '/snake_thumb.png', img: '/snake_preview.png', desc: 'Retro pixel-perfect survival challenge.' },
  { name: 'Memory Match', iconImg: '/memory_thumb.png', img: '/memory_match_preview.png', desc: 'Test your sharp cognitive limits.' }
];

const About = () => {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', color: 'var(--text-primary)', overflowX: 'hidden' }}>
      
      {/* Header section popping in */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-50px" }}
        variants={popTextVariant}
        style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}
      >
        <h1 className="gaming-font text-glow-blue" style={{ fontSize: '4rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }}>
          <Gamepad2 size={56} color="var(--accent-blue)" />
          ABOUT NEXUS
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
          Welcome to <strong style={{ color: 'var(--accent-purple)' }}>Nexus Esports Manager</strong>, the next-generation tournament management ecosystem designed for the most competitive organizers and players. Our platform blends robust mechanics with an undeniably dynamic visual style.
        </p>
      </motion.div>

      {/* Feature Grid with popping scale */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-50px" }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '5rem' }}
      >
        <motion.div variants={popTextVariant} className="stat-card" style={{ background: 'var(--glass-bg)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
          <Brain size={40} color="var(--accent-blue)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Intelligent Brackets</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Our smart generation logic automatically creates perfect brackets for any game. No more manual seeding or messy spreadsheets.
          </p>
        </motion.div>
        
        <motion.div variants={popTextVariant} className="stat-card" style={{ background: 'var(--glass-bg)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
          <Zap size={40} color="var(--accent-purple)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Real-time Action</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Instant updates means your audience is always in the loop. Score updates and leaderboard shifts happen in real-time.
          </p>
        </motion.div>

        <motion.div variants={popTextVariant} className="stat-card" style={{ background: 'var(--glass-bg)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
          <Trophy size={40} color="var(--accent-pink)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Premium Experience</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>
            From sleek animations to neon glassmorphism, our design is engineered to deliver a cutting-edge aesthetic that wows.
          </p>
        </motion.div>
      </motion.div>

      {/* Supported Games section (Flipper) */}
      <div style={{ marginBottom: '5rem', perspective: '1000px' }}>
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-50px" }} variants={popTextVariant}
          className="gaming-font" style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center', borderBottom: '2px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}
        >
          ACTIVE ARENAS
        </motion.h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {gamesList.map((game) => (
            <motion.div 
              key={game.name}
              variants={flipVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-50px" }}
              whileHover={{ scale: 1.08, y: -15, rotateX: 5, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ 
                position: 'relative', overflow: 'hidden', borderRadius: '16px', height: '320px', cursor: 'pointer',
                boxShadow: '0 15px 35px rgba(0,0,0,0.6)', transformStyle: 'preserve-3d'
              }}
            >
              <motion.img 
                src={game.img} alt={game.name} 
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1, transition: { duration: 1 } }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)' }} />
              <div style={{ position: 'absolute', bottom: '25px', left: '25px', right: '25px' }}>
                <div style={{ fontSize: '2rem', marginBottom: '5px' }}>{game.icon}</div>
                <h3 className="gaming-font" style={{ fontSize: '1.8rem', color: 'white', textShadow: '0 2px 4px rgba(0,0,0,0.8)', margin: '0 0 5px 0' }}>{game.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.4' }}>{game.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Engineering Philosophy Pop */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-50px" }}
        variants={popTextVariant}
        whileHover={{ scale: 1.02 }}
        style={{ 
          background: 'linear-gradient(145deg, rgba(13,13,22,0.9), rgba(20,20,35,0.8))', 
          padding: '4rem', 
          borderRadius: '24px',
          border: '1px solid var(--glass-border)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 0 40px rgba(157,0,255,0.1)'
        }}
      >
        <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(157,0,255,0.2) 0%, transparent 70%)', zIndex: 0 }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <ShieldCheck size={56} color="var(--accent-purple)" style={{ marginBottom: '1.5rem' }} />
          <h2 className="gaming-font" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>ENGINEERING EXCELLENCE</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.9', marginBottom: '1.5rem', maxWidth: '800px' }}>
            Built with a relentless focus on performance and aesthetic brilliance. We utilize modern component systems combined with custom Framer Motion variants to ensure that every click, scroll, and hover feels tactile, popping right off the screen.
          </p>
          <ul style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '2', paddingLeft: '20px' }}>
            <li><strong style={{ color: 'white' }}>State Management:</strong> Centralized real-time execution via contexts.</li>
            <li><strong style={{ color: 'white' }}>Glassmorphism & Depth:</strong> Layered UI elements casting authentic 3D spatial shadows.</li>
            <li><strong style={{ color: 'white' }}>Scroll Topography:</strong> Advanced viewport-linked animations triggering flawlessly on both desktop and mobile rigs.</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
