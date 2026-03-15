import { HeroSkeleton, ProductGridSkeleton } from '@/components/ui/Skeleton'

export default function CollectionsLoading() {
  return (
    <div className="bg-black min-h-screen">
      <HeroSkeleton />
      <div className="container-luxury py-14 md:py-20">
        <ProductGridSkeleton count={6} />
      </div>
    </div>
  )
}
