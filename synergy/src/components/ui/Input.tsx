import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, ...props }, ref) => {
    return (
      <div className="w-full relative group">
        {label && (
          <label className="block text-sm font-medium text-muted mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            type={type}
            className={cn(
              "peer flex h-11 w-full rounded-lg bg-obsidian-900 border border-obsidian-750/50 px-4 py-2 text-sm text-text-primary placeholder:text-muted",
              "focus:outline-none focus:border-gold/50 transition-all duration-200",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error && "border-error focus:border-error focus:ring-0",
              className
            )}
            ref={ref}
            {...props}
          />
          {/* Animated bottom border on focus */}
          <div className={cn(
            "absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-300 ease-out peer-focus:w-full rounded-b-lg",
            error && "bg-error peer-focus:w-full"
          )} />
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-error">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
