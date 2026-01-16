import { cn } from "@/lib/utils";

interface SpinnerProps {
  fullScreen?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Spinner({
  fullScreen = true,
  size = "md",
  className,
}: SpinnerProps) {
  const sizeClasses = {
    sm: "h-8 w-8 border-b-2",
    md: "h-12 w-12 border-b-2",
    lg: "h-16 w-16 border-b-4",
  };

  const containerClasses = fullScreen
    ? "min-h-[calc(100vh-4rem-4rem)] md:min-h-[calc(100vh-4rem)] flex items-center justify-center"
    : "flex items-center justify-center";

  return (
    <div className={containerClasses}>
      <div
        className={cn(
          "animate-spin rounded-full border-primary",
          sizeClasses[size],
          className
        )}
      />
    </div>
  );
}