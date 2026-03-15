import { clsx } from 'clsx'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx(
        'animate-pulse bg-white/[0.04] rounded',
        className
      )}
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-product mb-4" />
      <Skeleton className="h-3 w-16 mb-2" />
      <Skeleton className="h-5 w-40 mb-1" />
      <Skeleton className="h-3 w-24 mt-2" />
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div className="relative w-full min-h-[55vh] bg-black">
      <div className="container-luxury pt-32 md:pt-40 pb-20 space-y-4">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-12 w-80 max-w-full" />
        <Skeleton className="h-6 w-64 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full mt-4" />
      </div>
    </div>
  )
}

export function CartItemSkeleton() {
  return (
    <div className="py-8 flex gap-5">
      <Skeleton className="w-24 h-28 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-3 w-24" />
      </div>
      <Skeleton className="h-8 w-24" />
    </div>
  )
}

export function AccountSkeleton() {
  return (
    <div className="min-h-screen bg-black pt-32 md:pt-40 pb-16">
      <div className="container-luxury max-w-md mx-auto space-y-6">
        <Skeleton className="w-16 h-16 rounded-full mx-auto" />
        <Skeleton className="h-10 w-48 mx-auto" />
        <Skeleton className="h-4 w-64 mx-auto" />
        <div className="space-y-4 mt-10">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </div>
  )
}
