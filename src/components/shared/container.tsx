import { cn } from "@/lib/utils";

/**
 * Consistent page width + horizontal padding used across every section so
 * spacing stays uniform site-wide.
 */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}
