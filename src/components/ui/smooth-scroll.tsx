'use client';
import { ReactLenis } from 'lenis/react';
import React, { forwardRef } from 'react';

export interface SmoothScrollProps {
  children?: React.ReactNode;
}

const SmoothScroll = forwardRef<HTMLElement, SmoothScrollProps>(({ children }, ref) => {
  return (
    <ReactLenis root>
      <main ref={ref}>
        {children ? (
          children
        ) : (
          <article>
            <section className='text-white h-screen w-full bg-slate-950 grid place-content-center sticky top-0'>
              <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

              <h1 className='2xl:text-7xl text-6xl px-8 font-semibold text-center tracking-tight leading-[120%] font-heading'>
                I Know What Exactly You're <br /> Looking For! Scroll Please 👇
              </h1>
            </section>

            <section className='bg-[#0A192F] text-white grid place-content-center h-screen sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden border-t border-sky-800/40 shadow-2xl'>
              <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#0077c82e_1px,transparent_1px),linear-gradient(to_bottom,#0077c82e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
              <div className="relative z-10 text-center space-y-4 px-8">
                <span className="text-xs font-mono font-bold text-[#38BDF8] uppercase tracking-widest bg-sky-950/80 px-3 py-1 rounded-full border border-sky-800">
                  SMOOTH LENIS SCROLL EXPERIENCE
                </span>
                <h1 className='2xl:text-7xl text-4xl font-black font-heading tracking-tight leading-[120%] text-white uppercase'>
                  Solar Intelligence<br /> Accelerated
                </h1>
              </div>
            </section>

            <section className='text-white h-screen w-full bg-slate-950 grid place-content-center sticky top-0'>
              <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
              <h1 className='2xl:text-7xl text-5xl px-8 font-semibold text-center tracking-tight leading-[120%] font-heading'>
                Thanks To Smooth Scroll.
                <br /> Now Scroll Up Again ☝️
              </h1>
            </section>
          </article>
        )}
      </main>
    </ReactLenis>
  );
});

SmoothScroll.displayName = 'SmoothScroll';

export default SmoothScroll;
