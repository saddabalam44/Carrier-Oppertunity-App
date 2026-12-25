import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '../animations/variants';
import { 
  Brain, Rocket, Sparkles, ChevronRight, 
  Shield, Globe, Zap, ArrowRight, Star
} from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="mesh-bg" />
      
      {/* Decorative Orbs */}
      <div className="glow-orb bg-primary/20 -top-20 -left-20 animate-slow-float" />
      <div className="glow-orb bg-secondary/20 top-1/2 -right-40 animate-slow-float [animation-delay:2s]" />

      <main className="container mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center pt-20">
          <motion.div
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            animate="show"
            className="text-center max-w-5xl"
          >
            <motion.div
              variants={fadeIn("up", 0)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-primary-light text-xs font-bold tracking-[0.2em] uppercase mb-10"
            >
              <Star className="w-3 h-3 fill-primary-light" />
              <span>Version 2.0 Intelligence</span>
            </motion.div>

            <motion.h1
              variants={fadeIn("up", 0.1)}
              className="text-7xl md:text-9xl font-bold mb-8 tracking-tighter text-gradient leading-[0.9]"
            >
              Architecture <br />
              of Your <span className="text-gradient-primary">Future</span>
            </motion.h1>

            <motion.p
              variants={fadeIn("up", 0.2)}
              className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-14 leading-relaxed font-light"
            >
              The first AI-native career intelligence ecosystem built for the next 
              generation of thinkers, builders, and dreamers.
            </motion.p>

            <motion.div
              variants={fadeIn("up", 0.3)}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link to="/register" className="btn-premium group">
                Start Your Evolution
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/login" className="btn-secondary group">
                Explore Dashboard
              </Link>
            </motion.div>
          </motion.div>

          {/* Social Proof / Stats */}
          <motion.div 
            variants={fadeIn("up", 0.6)}
            initial="hidden"
            animate="show"
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700"
          >
            <StatItem label="Active Users" value="50K+" />
            <StatItem label="AI Roadmaps" value="1.2M" />
            <StatItem label="ATS Success" value="98%" />
            <StatItem label="Career Switches" value="15K" />
          </motion.div>
        </section>

        {/* Feature Showcase */}
        <section className="section-padding">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Built for Performance</h2>
            <p className="text-white/40 max-w-xl mx-auto">Sophisticated tools designed to give you an unfair advantage in the job market.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="w-6 h-6" />}
              title="Cognitive Roadmap"
              desc="Deep-learning algorithms that analyze 10,000+ career trajectories to build your perfect path."
              accent="primary"
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6" />}
              title="Instant Adaptation"
              desc="Our AI detects market shifts in real-time, updating your required skill-set automatically."
              accent="secondary"
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6" />}
              title="ATS Immunity"
              desc="Every resume generated is pre-tested against major ATS systems for guaranteed visibility."
              accent="highlight"
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding text-center">
          <div className="glass-card p-16 md:p-24 relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">Ready to evolve?</h2>
            <p className="text-xl text-white/50 mb-12 max-w-xl mx-auto">Join thousands of others building their future with Career Jini AI.</p>
            <Link to="/register" className="btn-premium">Initialize Session</Link>
          </div>
        </section>
      </main>

      <footer className="py-20 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Star className="w-4 h-4 fill-white" />
            </div>
            <span className="font-bold tracking-tighter">CAREER JINI AI</span>
          </div>
          <div className="flex gap-8 text-sm text-white/30">
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
          </div>
          <p className="text-xs text-white/20">© 2026 Career Jini AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const StatItem = ({ label, value }) => (
  <div className="text-center">
    <p className="text-2xl font-bold text-white">{value}</p>
    <p className="text-[10px] uppercase tracking-widest font-semibold">{label}</p>
  </div>
);

const FeatureCard = ({ icon, title, desc, accent }) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="glass-card p-10 group"
  >
    <div className={`mb-8 p-4 rounded-2xl bg-${accent}/10 w-fit text-${accent} group-hover:scale-110 transition-transform duration-500`}>
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-white/40 leading-relaxed font-light">{desc}</p>
  </motion.div>
);

export default LandingPage;
