import { Skeleton } from "@/components/motion/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#fafaf9] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="max-w-xl space-y-3">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-10 w-80" />
          <Skeleton className="h-4 w-full max-w-md" />
        </div>
        <Skeleton className="h-16 w-full rounded-2xl" />
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="h-[480px] w-full rounded-[1.75rem]" />
          <div className="space-y-5">
            <Skeleton className="h-48 w-full rounded-[1.75rem]" />
            <Skeleton className="h-56 w-full rounded-[1.75rem]" />
          </div>
        </div>
      </div>
    </div>
  );
}
