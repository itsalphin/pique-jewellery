export default function Loading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div role="status" className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border border-gold/30 border-t-gold rounded-full animate-spin" />
        <p className="label-brand text-ivory/55 text-[0.55rem]">Loading</p>
      </div>
    </div>
  )
}
