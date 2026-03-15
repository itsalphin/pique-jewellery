import { Skeleton } from '@/components/ui/Skeleton'

export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-black pt-28 md:pt-36">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <Skeleton className="aspect-product w-full" />
          <div className="space-y-4 py-8">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-20 w-full mt-4" />
            <Skeleton className="h-12 w-48 mt-8" />
          </div>
        </div>
      </div>
    </div>
  )
}
