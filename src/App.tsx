import { motion } from 'motion/react';
import { 
  BuildingSkeleton, 
  BlueprintGrid, 
  DataBlock, 
  DimensionLine,
  Crosshair,
  BridgeSkeleton,
  TowerSkeleton,
  GridAnalysis
} from './components/BlueprintUI';

export default function App() {
  return (
    <div className="relative min-h-screen selection:bg-zinc-900 selection:text-white pb-32">
      <BlueprintGrid />
      
      {/* Decorative Border */}
      <div className="fixed inset-4 border border-zinc-200 pointer-events-none z-50">
        <Crosshair className="-top-2 -left-2" />
        <Crosshair className="-top-2 -right-2" />
        <Crosshair className="-bottom-2 -left-2" />
        <Crosshair className="-bottom-2 -right-2" />
      </div>

      <main className="max-w-7xl mx-auto px-8 py-16 space-y-48">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col md:flex-row items-center justify-between gap-12 pt-20">
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] text-zinc-400 tracking-[0.3em] uppercase">Registered // CA-CONST-001</span>
                <div className="h-[1px] w-12 bg-zinc-300"></div>
              </div>
              <h1 className="text-7xl md:text-9xl font-mono font-light tracking-tighter leading-[0.85] text-zinc-900">
                CA<br />
                <span className="text-zinc-400">CONSTRUCTIONS</span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="max-w-md text-zinc-500 leading-relaxed font-light text-lg"
            >
              Mastering the physics of the impossible. We are a technical 
              construction collective redefining architectural boundaries through 
              computational precision and skeletal integrity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-8 pt-4"
            >
               <button id="cta-hero" className="group relative px-10 py-5 bg-zinc-900 text-white font-mono text-xs uppercase tracking-[0.2em] overflow-hidden transition-all hover:pr-14">
                 <span className="relative z-10 transition-transform group-hover:-translate-x-2 block">Initiate Inquiry</span>
                 <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all font-mono">→</span>
               </button>
               <div className="hidden lg:block">
                 <DimensionLine length="160px" label="ACTION_SEQUENCE_INVOKE" />
               </div>
            </motion.div>
          </div>

          <div className="flex-1 flex justify-center md:justify-end relative">
            <BuildingSkeleton />
          </div>
        </section>

        {/* Vision Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <DataBlock title="Vision // Alpha">
              <div className="space-y-6">
                <p className="text-2xl font-light leading-relaxed text-zinc-800">
                  Engineering the next century of structural evolution.
                </p>
                <div className="pt-4 border-t border-zinc-100">
                  <p className="text-[10px] font-mono text-zinc-400 mb-4 uppercase">System Diagnostics</p>
                  <GridAnalysis />
                </div>
              </div>
           </DataBlock>

           <div className="flex flex-col justify-center space-y-12 pl-0 md:pl-12">
              <div className="space-y-4">
                <div className="w-12 h-[1px] bg-zinc-900"></div>
                <h3 className="font-mono text-sm tracking-widest uppercase">Methodology // Zero-Tolerance</h3>
                <p className="text-zinc-500 font-light leading-relaxed">
                  Every millimeter is accounted for. Every stress point is simulated. 
                  Our construction phase is merely the physical manifestation of 
                  an already perfect digital model.
                </p>
              </div>
              <div className="flex gap-4">
                 {[ '4K_RESO', 'STRUCT_ALGO', 'GEO_VOID' ].map(tag => (
                   <span key={tag} className="border border-zinc-200 px-3 py-1 font-mono text-[8px] text-zinc-400 uppercase tracking-widest">{tag}</span>
                 ))}
              </div>
           </div>
        </section>

        {/* CEO Message Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
            <TowerSkeleton />
          </div>
          <div className="max-w-4xl mx-auto relative z-10">
             <div className="relative p-16 bg-white/40 backdrop-blur-xl border border-zinc-200 shadow-2xl shadow-zinc-200/50">
                <div className="absolute -top-[2px] left-1/4 w-1/2 h-[2px] bg-zinc-900"></div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] text-zinc-400 tracking-[0.5em]">DOCUMENT_REF: CEO_M_02</div>
                
                <h2 className="font-mono text-zinc-400 text-[10px] mb-12 tracking-[0.3em] uppercase border-b border-zinc-100 pb-4 inline-block">Founder Manifesto</h2>
                
                <blockquote className="text-3xl md:text-4xl font-light text-zinc-900 leading-[1.1] mb-16 italic">
                   "We don't build to fill space; we build to define it. CA Constructions represents the intersection of brute physics and poetic design."
                </blockquote>
                
                <div className="flex items-end justify-between border-t border-zinc-100 pt-8">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-full border border-zinc-200 bg-zinc-50 flex items-center justify-center font-mono text-xs text-zinc-300">PHOTO</div>
                      <div>
                        <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Authentication</p>
                        <p className="font-['Caveat'] text-5xl text-zinc-900 leading-none">C. Abramov</p>
                      </div>
                   </div>
                   <div className="text-right hidden sm:block">
                      <p className="text-[8px] font-mono text-zinc-400 uppercase">Timestamp</p>
                      <p className="text-[10px] font-mono text-zinc-500">2026.04.30 // 15:34:50Z</p>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* Portfolio / Building Blueprints */}
        <section className="space-y-32">
           <div className="text-center space-y-4">
              <h2 className="font-mono text-xs text-zinc-400 tracking-[0.5em] uppercase">Structural Portfolio // Phase_04</h2>
              <p className="text-4xl font-light text-zinc-900 tracking-tight">Anatomy of our Marvels</p>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="order-2 lg:order-1 space-y-8">
                <div className="space-y-4">
                  <span className="font-mono text-[10px] text-zinc-400">INDEX: #B_014</span>
                  <h3 className="text-5xl font-mono font-light tracking-tighter">THE VORTEX<br /><span className="text-zinc-400">SUSPENSION</span></h3>
                </div>
                <p className="text-zinc-500 leading-relaxed font-light">
                  A multi-span suspension bridge utilizing carbon-polymer tendons. 
                  Engineered to withstand seismic activity exceeding 9.2 magnitude.
                </p>
                <div className="grid grid-cols-2 gap-8 font-mono text-[10px] text-zinc-400">
                   <div className="border-l border-zinc-200 pl-4 space-y-1">
                      <p>DENSITY</p>
                      <p className="text-zinc-900">0.82 g/cm³</p>
                   </div>
                   <div className="border-l border-zinc-200 pl-4 space-y-1">
                      <p>TENSILE</p>
                      <p className="text-zinc-900">4,200 MPa</p>
                   </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 bg-zinc-50/50 p-8 border border-zinc-100 relative">
                 <div className="absolute top-4 left-4 border-t border-l border-zinc-300 w-8 h-8"></div>
                 <BridgeSkeleton />
                 <div className="absolute bottom-4 right-4 border-b border-r border-zinc-300 w-8 h-8"></div>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="bg-zinc-50/50 p-8 border border-zinc-100 relative">
                 <div className="absolute top-4 right-4 border-t border-r border-zinc-300 w-8 h-8"></div>
                 <TowerSkeleton />
                 <div className="absolute bottom-4 left-4 border-b border-l border-zinc-300 w-8 h-8"></div>
              </div>
              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="font-mono text-[10px] text-zinc-400">INDEX: #T_992</span>
                  <h3 className="text-5xl font-mono font-light tracking-tighter">SKY<br /><span className="text-zinc-400">SKELETON</span></h3>
                </div>
                <p className="text-zinc-500 leading-relaxed font-light">
                  A vertical modular tower with integrated exoskeleton bracing. 
                  Designed for hyper-dense urban environments.
                </p>
                <ul className="space-y-2 font-mono text-[10px] text-zinc-500 uppercase">
                   <li>• Level 00-40: Commercial [Active]</li>
                   <li>• Level 41-88: Residential [Passive]</li>
                   <li>• Level 89-102: Atmosphere Gen [System]</li>
                </ul>
              </div>
           </div>
        </section>

        {/* Technical Specifications Section */}
        <section className="bg-zinc-900 text-white p-12 md:p-24 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
             <BlueprintGrid />
           </div>
           
           <div className="relative z-10 flex flex-col lg:flex-row gap-24">
              <div className="lg:w-1/3 space-y-8">
                 <h2 className="text-5xl font-light tracking-tighter leading-none">TECH_DATA<br /><span className="text-zinc-500">SPEC_SHEET</span></h2>
                 <p className="text-zinc-400 font-light text-sm uppercase tracking-widest font-mono">Construction Phase // Alpha 7</p>
              </div>
              
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-12 font-mono text-[10px] tracking-[0.2em]">
                 {[ 
                   { l: 'MATERIAL', v: 'AERO-GRADE TITANIUM' },
                   { l: 'TOLERANCE', v: '±0.002 MM' },
                   { l: 'CORE_SCAN', v: 'RESONANCE_IMAGING' },
                   { l: 'STRESS_CAP', v: '98,000 TONNES' },
                   { l: 'THERMAL', v: '-40C TO +120C' },
                   { l: 'LOAD_DIST', v: 'SYMMETRIC_PARA' }
                 ].map(item => (
                   <div key={item.l} className="border-b border-white/10 pb-4 space-y-2">
                     <p className="text-zinc-600">{item.l}</p>
                     <p className="text-white text-lg tracking-tight font-light">{item.v}</p>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        {/* Closing CTA */}
        <section className="text-center space-y-12 py-32 border-y border-zinc-100 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-zinc-200"></div>
          <div className="space-y-4">
            <h2 className="text-6xl md:text-8xl font-mono font-light text-zinc-900 tracking-tighter">READY TO<br /><span className="text-zinc-300">MANIFEST?</span></h2>
            <p className="text-zinc-500 font-light tracking-widest uppercase text-xs">Requesting access to priority queue...</p>
          </div>
          
          <div className="flex flex-col items-center gap-6">
            <button className="px-16 py-8 bg-zinc-900 text-white font-mono text-sm uppercase tracking-[0.5em] hover:bg-zinc-800 transition-colors relative group">
              Start Project Collaboration
              <span className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-zinc-900"></span>
              <span className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-zinc-900"></span>
            </button>
            <p className="text-[10px] font-mono text-zinc-400">RESPONSE_TIME: &lt; 24 HOURS</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 pb-16 relative">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
            <div className="space-y-8">
               <h2 className="font-mono text-5xl tracking-tighter uppercase font-bold text-zinc-900">CA.</h2>
               <div className="grid grid-cols-2 gap-16">
                  <div className="space-y-2">
                    <p className="text-[10px] font-mono text-zinc-400 uppercase">London</p>
                    <p className="text-xs text-zinc-500 font-light">42 Structural Plz, EC1</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-mono text-zinc-400 uppercase">Singapore</p>
                    <p className="text-xs text-zinc-500 font-light">8 Vector Tower, CBD</p>
                  </div>
               </div>
            </div>

            <div className="flex gap-24">
               <div className="space-y-4">
                 <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest underline underline-offset-8 decoration-zinc-200">Social_Connect</p>
                 <ul className="space-y-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    <li><a href="#" className="hover:text-zinc-900 transition-colors">LinkedIn // 01</a></li>
                    <li><a href="#" className="hover:text-zinc-900 transition-colors">Instagram // 02</a></li>
                    <li><a href="#" className="hover:text-zinc-900 transition-colors">Behance // 03</a></li>
                 </ul>
               </div>
            </div>
          </div>

          <div className="mt-32 pt-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between gap-8 text-[8px] font-mono text-zinc-400 uppercase tracking-[0.2em]">
             <div className="flex gap-8">
               <p>© {new Date().getFullYear()} CA CONSTRUCTIONS</p>
               <p>All Rights Reserved</p>
             </div>
             <div className="flex gap-8">
               <p>Built with Precision // v2.1.0-RC</p>
               <p>Core System // Active</p>
             </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
