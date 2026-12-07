export default function Loading() {
  return (
    <div className="container py-12">
      <div className="skeleton mb-7 h-5 w-36" />
      <div className="grid gap-10 md:grid-cols-2">
        <div className="skeleton h-[420px]" />
        <div className="space-y-5">
          <div className="skeleton h-6 w-28" />
          <div className="skeleton h-12 w-4/5" />
          <div className="skeleton h-4 w-1/3" />
          <div className="skeleton h-28 w-full" />
          <div className="skeleton h-12 w-40" />
        </div>
      </div>
    </div>
  );
}
