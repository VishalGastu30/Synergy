import { FC } from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "circle" | "rectangular" | "text";
}

export const Skeleton: FC<SkeletonProps> = ({ className, variant = "rectangular" }) => {
  return (
    <div
      className={cn(
        "skeleton-shimmer",
        variant === "circle" && "rounded-full",
        variant === "rectangular" && "rounded-lg",
        variant === "text" && "h-4 w-3/4 rounded-md",
        className
      )}
    />
  );
};

export const CardSkeleton: FC = () => {
  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Skeleton variant="circle" className="w-12 h-12" />
        <div className="flex-1">
          <Skeleton variant="text" className="w-1/2 mb-2" />
          <Skeleton variant="text" className="w-1/3" />
        </div>
      </div>
      <div className="mt-4">
        <Skeleton variant="rectangular" className="w-full h-24" />
      </div>
    </div>
  );
};
