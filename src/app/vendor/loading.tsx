import { PageSkeleton } from "@/components/motion/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f7f6f4] px-4 py-8 sm:px-6 lg:pl-72 lg:pr-8">
      <PageSkeleton />
    </div>
  );
}
