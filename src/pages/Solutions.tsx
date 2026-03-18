import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Solutions = () => {
  return (
    <div className="min-h-screen bg-obsidian text-white pt-32 pb-24">
      <div className="container mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-white/40 hover:text-ethereal-blue transition-colors mb-12 uppercase tracking-widest text-xs font-bold">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tight">
            Enterprise <span className="bg-clip-text text-transparent bg-gradient-to-r from-ethereal-blue to-ethereal-teal glow-text">Solutions</span>
          </h1>
          <p className="max-w-2xl text-xl text-white/50 font-light leading-relaxed">
            We deploy specialized agentic systems and high-performance infrastructure tailored for complex industrial and financial ecosystems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Solution 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 rounded-3xl border-white/5 group hover:border-ethereal-blue/30 transition-all duration-500"
          >
            <div className="w-16 h-16 bg-ethereal-blue/10 rounded-2xl flex items-center justify-center text-ethereal-blue mb-8 group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Autonomous Risk Mitigation</h3>
            <p className="text-white/40 leading-relaxed mb-8">
              Real-time agentic monitoring that identifies and neutralizes operational risks before they impact the bottom line.
            </p>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-ethereal-blue" /> Predictive Anomaly Detection</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-ethereal-blue" /> Automated Compliance Auditing</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-ethereal-blue" /> Self-Healing Infrastructure</li>
            </ul>
          </motion.div>

          {/* Solution 2 */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 rounded-3xl border-white/5 group hover:border-ethereal-teal/30 transition-all duration-500"
          >
            <div className="w-16 h-16 bg-ethereal-teal/10 rounded-2xl flex items-center justify-center text-ethereal-teal mb-8 group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">High-Frequency Intelligence</h3>
            <p className="text-white/40 leading-relaxed mb-8">
              Low-latency data processing pipelines that feed agentic decision engines for rapid market response.
            </p>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-ethereal-teal" /> Sub-millisecond Data Ingestion</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-ethereal-teal" /> Real-time Sentiment Analysis</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-ethereal-teal" /> Automated Execution Engines</li>
            </ul>
          </motion.div>
        </div>

        {/* Vaporwave Visual Section */}
        <div className="mt-32 relative h-[400px] rounded-3xl overflow-hidden glass-card border-white/5 bg-[#1a0b2e]">
             {/* Starfield */}
             <div className="absolute inset-0">
                {[...Array(40)].map((_, i) => (
                  <div 
                    key={i} 
                    className="star" 
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      width: '2px',
                      height: '2px'
                    }}
                  />
                ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
                <h2 className="text-4xl md:text-6xl font-bold tracking-[0.5em] text-white/5 italic uppercase">Synthetic Reality</h2>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-[40%] vapor-grid-purple opacity-30" style={{ transform: 'perspective(100px) rotateX(60deg)', transformOrigin: 'top' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Solutions;
