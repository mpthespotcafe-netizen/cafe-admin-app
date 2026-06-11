import { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-52 flex-col items-center justify-center px-6 text-center">
      <div className="mb-3 rounded-2xl bg-stone-100 p-3 text-stone-500">
        <Icon size={22} />
      </div>
      <p className="font-semibold text-stone-800">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-stone-500">{description}</p>
    </div>
  );
}
