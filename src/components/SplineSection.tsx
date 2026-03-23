import { SplineScene } from '@/components/ui/splite'
import { Spotlight } from '@/components/ui/spotlight'

export function SplineSection() {
  return (
    <section className="w-full bg-[#0a0a0a] relative overflow-hidden">
      <div className="w-full h-[600px] relative overflow-hidden">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

        <div className="flex h-full">
          {/* Left content */}
          <div className="flex-1 p-12 relative z-10 flex flex-col justify-center">
            <p className="text-[#F1B497] text-xs tracking-[0.18em] uppercase mb-4 font-sans">
              What We Do
            </p>
            <h2
              className="font-serif font-light leading-none mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', color: '#e0e0e0' }}
            >
              We build.<br />We run ads.<br />You scale.
            </h2>
            <p className="text-neutral-500 max-w-sm text-sm leading-relaxed font-sans">
              Custom websites with lead capture. Meta ad campaigns that convert.
              High-quality video creatives shot and edited in-house.
              Everything your business needs to dominate locally.
            </p>
          </div>

          {/* Right: 3D Spline scene */}
          <div className="flex-1 relative">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
