import React from "react";

type ButtonProps = {
    children: React.ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    className?: string;
    disabled?: boolean;
    variant?: "solid" | "transparent";
};

const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    type = "button",
    className = "",
    disabled = false,
    variant = "solid",
}) => {
    const baseStyles = `
        px-4 py-2 inline-flex items-center justify-center gap-2 whitespace-nowrap 
        rounded-md text-sm font-medium ring-offset-background transition-colors 
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring 
        focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 
        [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0
    `;

    const variantStyles = {
        solid: "bg-[#8b6bd1] text-white",
        transparent: "bg-transparent text-[#8b6bd1] border border-[#8b6bd1] hover:bg-[#8b6bd1]/10",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
