import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Github, Mail, ArrowRight, Check, Activity, Shield, Terminal, Settings } from 'lucide-react';
import { FaDiscord } from 'react-icons/fa';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const SpotlightCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden glass-card transition-all duration-500 group ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.06), transparent 40%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default function Home() {
  const [discordCopied, setDiscordCopied] = useState(false);

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText("yentheterrible_");
    setDiscordCopied(true);
    setTimeout(() => setDiscordCopied(false), 2000);
  };

  return (
    <div className="w-full text-white selection:bg-white selection:text-black relative">
      
      {/* Background Micro-Texture & Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMwMDAwMDAiLz48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMTExMTExIi8+PC9zdmc+')] opacity-[0.8]" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="#" className="text-xl font-bold text-white tracking-tight">yen.</a>
            <div className="flex items-center gap-2 pl-4 border-l border-white/10 hidden sm:flex">
              <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
              <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Sys.Online</span>
            </div>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium text-white/60">
            <a href="#projects" className="hover:text-white transition-colors relative group">
              Projects
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
            </a>
            <a href="#contact" className="hover:text-white transition-colors relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-6 md:px-8 max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="flex flex-col gap-6 text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
                <Terminal className="w-3.5 h-3.5 text-white/60" />
                <span className="text-xs font-mono text-white/70 uppercase tracking-wider">Software Architect</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm yen.
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-xl md:text-2xl text-white/60 max-w-lg mx-auto md:mx-0 leading-relaxed font-light"
            >
              Software architecture & automation. Crafting robust systems, APIs, and precise security tools.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mt-6"
            >
              <a href="#projects" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full font-medium hover:bg-white/90 transition-all hover:gap-3">
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-transparent border border-white/20 text-white px-7 py-3.5 rounded-full font-medium hover:bg-white/5 transition-colors">
                Contact Me
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 flex items-center justify-center md:justify-start gap-8 border-t border-white/5 pt-8"
            >
              <div>
                <div className="text-2xl font-bold text-white">~1.4M+</div>
                <div className="text-xs text-white/40 font-mono uppercase tracking-widest mt-1">Users Scaled</div>
              </div>
              <div className="w-[1px] h-10 bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-xs text-white/40 font-mono uppercase tracking-widest mt-1">Uptime Focus</div>
              </div>
            </motion.div>
          </div>
          
          <div className="relative w-full max-w-[280px] md:max-w-[360px] mx-auto">
            {/* Ambient glow behind avatar */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
              className="absolute -inset-8 bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_70%)] rounded-full blur-2xl z-0" 
            />
            {/* Technical rings */}
            <motion.div 
              initial={{ opacity: 0, rotate: -45 }} animate={{ opacity: 1, rotate: 0 }} transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute -inset-4 border border-white/5 rounded-full z-0"
            />
            
            {/* Avatar Frame */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="relative z-10 w-full aspect-square rounded-[24px] overflow-hidden border border-white/10 p-[1px] bg-gradient-to-b from-white/10 to-transparent shadow-2xl backdrop-blur-sm"
            >
              <div className="w-full h-full rounded-[23px] overflow-hidden bg-black relative group">
                <img 
                  src="/yen-avatar.jpg" 
                  alt="yen" 
                  className="w-full h-full object-cover object-center" 
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[23px] pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Bento Grid */}
      <section className="py-16 md:py-24 px-6 md:px-8 max-w-6xl mx-auto relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/5 pb-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Skills & Expertise</h2>
            <div className="text-xs font-mono text-white/30 tracking-[0.2em] uppercase mt-2 md:mt-0">Technical Stack</div>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FadeIn delay={0.1}>
            <SpotlightCard className="h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6 opacity-60">
                <Activity className="w-5 h-5" />
                <h3 className="text-xl font-bold text-white tracking-tight">Domains</h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                <span className="pill">Web & Backend</span>
                <span className="pill">APIs & Automation</span>
                <span className="pill">Databases</span>
                <span className="pill">Software Architecture</span>
                <span className="pill">UI / UX</span>
              </div>
            </SpotlightCard>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <SpotlightCard className="h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6 opacity-60">
                <Shield className="w-5 h-5" />
                <h3 className="text-xl font-bold text-white tracking-tight">Specialty</h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                <span className="pill">Discord Bots</span>
                <span className="pill">Server Automation</span>
                <span className="pill">Command Systems</span>
                <span className="pill">Moderation Tools</span>
                <span className="pill">Security & Protection</span>
              </div>
            </SpotlightCard>
          </FadeIn>

          <FadeIn delay={0.3}>
            <SpotlightCard className="h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6 opacity-60">
                <Terminal className="w-5 h-5" />
                <h3 className="text-xl font-bold text-white tracking-tight">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto font-mono text-xs">
                <span className="pill tracking-wide">Python</span>
                <span className="pill tracking-wide">TypeScript / JS</span>
                <span className="pill tracking-wide">Lua</span>
                <span className="pill tracking-wide">C#</span>
                <span className="pill tracking-wide">Rust</span>
                <span className="pill tracking-wide">HTML / CSS</span>
              </div>
            </SpotlightCard>
          </FadeIn>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 md:py-24 px-6 md:px-8 max-w-6xl mx-auto relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/5 pb-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Experience</h2>
            <div className="text-xs font-mono text-white/30 tracking-[0.2em] uppercase mt-2 md:mt-0">Operational History</div>
          </div>
        </FadeIn>
        
        <div className="flex flex-col gap-6">
          <FadeIn delay={0.1}>
            <SpotlightCard className="group">
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10 opacity-0 group-hover:opacity-100 transition-opacity m-4" />
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2 border-b border-white/5 pb-4">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-white/80" />
                  <h3 className="text-2xl font-bold text-white tracking-tight">Ronix</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-white/90 border border-white/10 px-3 py-1 rounded-md bg-white/5">Former Admin</span>
                  <span className="text-xs font-mono text-white/40 tracking-widest uppercase">~800K Members</span>
                </div>
              </div>
              <ul className="text-white/60 leading-relaxed space-y-3 pl-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 bg-white/30 rounded-full shrink-0" />
                  <span>Managed core system architecture and server automation tools to support a massive active user base.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 bg-white/30 rounded-full shrink-0" />
                  <span>Overseen community security, moderation infrastructure, and custom tool integration.</span>
                </li>
              </ul>
            </SpotlightCard>
          </FadeIn>

          <FadeIn delay={0.2}>
            <SpotlightCard className="group">
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10 opacity-0 group-hover:opacity-100 transition-opacity m-4" />
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2 border-b border-white/5 pb-4">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-white/80" />
                  <h3 className="text-2xl font-bold text-white tracking-tight">H4xScripts</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-white/90 border border-white/10 px-3 py-1 rounded-md bg-white/5">Bot Developer & Mgmt</span>
                  <span className="text-xs font-mono text-white/40 tracking-widest uppercase">~253K Members</span>
                </div>
              </div>
              <ul className="text-white/60 leading-relaxed space-y-3 pl-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 bg-white/30 rounded-full shrink-0" />
                  <span>Designed, developed, and maintained custom high-performance Discord bots.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 bg-white/30 rounded-full shrink-0" />
                  <span>Engineered robust backend command systems and API integrations for automated server workflows.</span>
                </li>
              </ul>
            </SpotlightCard>
          </FadeIn>

          <FadeIn delay={0.3}>
            <SpotlightCard className="group">
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10 opacity-0 group-hover:opacity-100 transition-opacity m-4" />
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2 border-b border-white/5 pb-4">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-white/50" />
                  <h3 className="text-2xl font-bold text-white tracking-tight opacity-70">Snowy Hub</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-white/70 border border-white/10 px-3 py-1 rounded-md bg-white/5">Former Developer</span>
                  <span className="text-xs font-mono text-white/40 tracking-widest uppercase">~410K Members</span>
                </div>
              </div>
              <ul className="text-white/60 leading-relaxed space-y-3 pl-2">
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 bg-white/30 rounded-full shrink-0" />
                  <span>Developed custom moderation tools and security features to protect the community.</span>
                </li>
              </ul>
            </SpotlightCard>
          </FadeIn>
        </div>
      </section>

      {/* Projects Bento Grid */}
      <section id="projects" className="py-16 md:py-24 px-6 md:px-8 max-w-6xl mx-auto relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/5 pb-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Projects</h2>
            <div className="text-xs font-mono text-white/30 tracking-[0.2em] uppercase mt-2 md:mt-0">Selected Works</div>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Flagship: UwUMP */}
          <FadeIn delay={0.1} className="md:col-span-2">
            <SpotlightCard className="group">
              <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                <div className="text-[140px] font-extrabold leading-none -mt-10 -mr-6 font-mono">U</div>
              </div>
              
              <div className="flex flex-col md:flex-row justify-between items-start border-b border-white/10 pb-6 mb-8 gap-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-white/80"></span>
                  </span>
                  <h3 className="text-4xl font-bold text-white tracking-tight">UwUMP</h3>
                  <span className="px-3 py-1 rounded-full bg-white text-black font-bold text-xs tracking-wide uppercase ml-2">Flagship</span>
                </div>
                <div className="flex flex-col items-start md:items-end font-mono">
                  <span className="text-[10px] uppercase tracking-widest text-white/40">Status</span>
                  <span className="text-sm text-white/80">SYSTEM.ACTIVE</span>
                </div>
              </div>

              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start justify-between">
                <div className="flex-1 max-w-3xl">
                  <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-8 font-light">
                    A multipurpose Discord bot designed for absolute server control. Built with anti-nuke mechanisms, advanced staff management, and robust moderation utilities.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="pill flex-col items-start px-4 py-3 bg-white/[0.02]">
                      <span className="text-white/40 text-[10px] font-mono uppercase mb-1">Module</span>
                      <span className="text-sm font-semibold">Anti-Nuke</span>
                    </div>
                    <div className="pill flex-col items-start px-4 py-3 bg-white/[0.02]">
                      <span className="text-white/40 text-[10px] font-mono uppercase mb-1">Module</span>
                      <span className="text-sm font-semibold">Automated Sys</span>
                    </div>
                    <div className="pill flex-col items-start px-4 py-3 bg-white/[0.02]">
                      <span className="text-white/40 text-[10px] font-mono uppercase mb-1">Engine</span>
                      <span className="text-sm font-semibold">Custom Cmds</span>
                    </div>
                    <div className="pill flex-col items-start px-4 py-3 bg-white/[0.02]">
                      <span className="text-white/40 text-[10px] font-mono uppercase mb-1">Tools</span>
                      <span className="text-sm font-semibold">Administrative</span>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </FadeIn>

          <FadeIn delay={0.2}>
            <SpotlightCard className="h-full">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-white tracking-tight">Luigi</h3>
                <Settings className="w-5 h-5 text-white/30" />
              </div>
              <p className="text-white/60 leading-relaxed mb-8 flex-1">
                A massive economy bot featuring virtual currency, detailed progression systems, leaderboards, and interactive game-like mechanics.
              </p>
              <div className="flex flex-wrap gap-2 mt-auto border-t border-white/5 pt-6">
                <span className="pill text-xs">Virtual Currency</span>
                <span className="pill text-xs">Leaderboards</span>
              </div>
            </SpotlightCard>
          </FadeIn>

          <FadeIn delay={0.3}>
            <SpotlightCard className="h-full">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-white tracking-tight">castle.aic</h3>
                <Settings className="w-5 h-5 text-white/30" />
              </div>
              <p className="text-white/60 leading-relaxed mb-8 flex-1">
                A specialized architecture and infrastructure project. Focused on modern systems deployment and scalable engineering.
              </p>
              <div className="flex flex-wrap gap-2 mt-auto border-t border-white/5 pt-6">
                <span className="pill text-xs">Architecture</span>
                <span className="pill text-xs">Infrastructure</span>
              </div>
            </SpotlightCard>
          </FadeIn>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-32 px-6 md:px-8 max-w-6xl mx-auto relative z-10">
        <FadeIn>
          <div className="glass-card flex flex-col items-center text-center p-12 md:p-24 relative overflow-hidden group">
            {/* Spotlight inside contact */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="relative z-10 mb-8 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 text-white/50">
              <Mail className="w-6 h-6" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10 tracking-tight">Let's Connect</h2>
            <p className="text-lg text-white/60 max-w-xl mb-12 relative z-10 font-light">
              Interested in collaborating on a project or discussing software architecture? Feel free to reach out.
            </p>
            
            <div className="flex flex-col md:flex-row items-center gap-4 relative z-10 w-full md:w-auto">
              <a 
                href="https://github.com/yentheterrible" 
                target="_blank" 
                rel="noreferrer"
                className="w-full md:w-auto flex items-center justify-center gap-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white px-8 py-4 rounded-xl font-medium transition-all group/btn"
              >
                <Github className="w-5 h-5 opacity-70 group-hover/btn:opacity-100 transition-opacity" /> GitHub
              </a>
              <a 
                href="mailto:yenthet3rrible@gmail.com" 
                className="w-full md:w-auto flex items-center justify-center gap-3 bg-white text-black hover:bg-white/90 px-8 py-4 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                <Mail className="w-5 h-5" /> Email Me
              </a>
              <button 
                onClick={handleCopyDiscord}
                className="w-full md:w-auto flex items-center justify-center gap-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white px-8 py-4 rounded-xl font-medium transition-all group/btn"
                title="Copy Discord Tag"
              >
                {discordCopied ? (
                  <>
                    <Check className="w-5 h-5 text-white" /> Copied!
                  </>
                ) : (
                  <>
                    <FaDiscord className="w-5 h-5 opacity-70 group-hover/btn:opacity-100 transition-opacity" /> yentheterrible_
                  </>
                )}
              </button>
            </div>
          </div>
        </FadeIn>
        
        <div className="mt-20 pb-8 flex flex-col md:flex-row items-center justify-between text-white/30 text-xs font-mono tracking-widest uppercase border-t border-white/5 pt-8">
          <div>© {new Date().getFullYear()} yen. All rights reserved.</div>
          <div className="mt-4 md:mt-0 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
            System Architecture
          </div>
        </div>
      </section>

    </div>
  );
}