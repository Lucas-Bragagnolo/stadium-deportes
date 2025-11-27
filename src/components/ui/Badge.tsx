import * as React from "react"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
}

function Badge({ className = '', variant = 'default', ...props }: BadgeProps) {
  const baseClasses = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  
  const variantClasses = {
    default: "border-transparent bg-primary-500 text-white hover:bg-primary-600",
    secondary: "border-transparent bg-secondary-500 text-white hover:bg-secondary-600",
    destructive: "border-transparent bg-red-500 text-white hover:bg-red-600",
    outline: "text-foreground border-current",
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props} />
  )
}

export { Badge }
