import { FC, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  variant?: "default" | "glass" | "elevated";
}

type MotionCardProps = CardProps & HTMLMotionProps<"div">;

export const Card: FC<MotionCardProps> = ({
  className,
  hoverEffect = false,
  variant = "default",
  children,
  ...props
}) => {
  const variants = {
    default: "bg-obsidian-800 border-obsidian-750/50",
    glass: "glass-card",
    elevated: "bg-obsidian-800 border-obsidian-750/50 shadow-[0_8px_32px_rgba(0,0,0,0.37)]",
  };

  return (
    <motion.div
      whileHover={hoverEffect ? { y: -2, transition: { duration: 0.2, ease: "easeOut" } } : {}}
      className={cn(
        "rounded-xl overflow-hidden border",
        variants[variant],
        hoverEffect && "transition-all duration-200 hover:gold-glow",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
