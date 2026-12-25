export const fadeIn = (direction = "up", delay = 0) => {
    return {
        hidden: {
            y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
            x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
            opacity: 0,
        },
        show: {
            y: 0,
            x: 0,
            opacity: 1,
            transition: {
                type: "tween",
                duration: 1.2,
                delay: delay,
                ease: [0.25, 0.25, 0.25, 0.75],
            },
        },
    };
};

export const staggerContainer = (staggerChildren, delayChildren) => {
    return {
        hidden: {},
        show: {
            transition: {
                staggerChildren: staggerChildren,
                delayChildren: delayChildren || 0,
            },
        },
    };
};

export const glowAnimation = {
    initial: { boxShadow: "0 0 0px rgba(139, 92, 246, 0)" },
    animate: {
        boxShadow: "0 0 20px rgba(139, 92, 246, 0.6)",
        transition: {
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse",
        },
    },
};
