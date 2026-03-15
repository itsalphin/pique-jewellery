import { Skeleton, CartItemSkeleton } from '@/components/ui/Skeleton'

export default function CartLoading() {
  return (
    <div className="min-h-screen bg-black pt-32 md:pt-40 pb-16">
      <div className="container-luxury">
        <Skeleton className="h-4 w-20 mb-3" />
        <Skeleton className="h-10 w-40 mb-12" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 divide-y divide-white/5">
            <CartItemSkeleton />
            <CartItemSkeleton />
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="h-80 w-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
