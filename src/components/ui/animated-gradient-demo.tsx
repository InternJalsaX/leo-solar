import AnimatedGradient from "./animated-gradient";

export default function AnimatedGradientDemo() {
  return (
    <div className="relative flex items-center justify-center min-h-[400px] p-8 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
      <AnimatedGradient
        config={{
          preset: "Prism"
        }}
        noise={{ opacity: 0.1, scale: 1 }}
      />
      <div className="relative z-10 text-center space-y-2 bg-white/80 backdrop-blur-md p-6 rounded-xl border border-slate-200 shadow-lg">
        <h3 className="text-2xl font-extrabold text-slate-900 font-heading">
          WebGL2 Animated Gradient Background
        </h3>
        <p className="text-xs text-slate-600 font-mono">
          Ingested into src/components/ui/animated-gradient.tsx
        </p>
      </div>
    </div>
  );
}
