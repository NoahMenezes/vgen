import React from 'react'

const Team = () => {
  return (
       <div className="w-full max-w-xl pt-8 mt-12 border-t border-white/10 flex flex-col gap-3">
            <span className="text-[10px] uppercase tracking-widest text-white/30 font-medium font-sans">
              Our Team
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white/50 font-medium font-sans">
              <span className="hover:text-white transition-colors duration-150">Noah Menezes</span>
              <span className="text-white/20">•</span>
              <span className="hover:text-white transition-colors duration-150">Jared Furtado</span>
              <span className="text-white/20">•</span>
              <span className="hover:text-white transition-colors duration-150">Piyush Prajapat</span>
              <span className="text-white/20">•</span>
              <span className="hover:text-white transition-colors duration-150">Vibhu Porobo</span>
              <span className="text-white/20">•</span>
              <span className="hover:text-white transition-colors duration-150">G Karrtikeya</span>
            </div>
</div>
        
  )
}

export default Team