import React, { useEffect, useState } from "react";

const roles = [
    "React.js Developer",
    "MERN Stack Developer",
    "ERP & WMS Builder",
    "React & Material UI Specialist",
    "Enterprise Workflow Builder",
    "REST API Developer",
    "GenAI-Assisted Engineer",
    "MERN Stack Developer",
];

export const RoleRotator: React.FC = () => {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        const typingSpeed = isDeleting ? 40 : 75;

        const timeout = setTimeout(() => {
            if (!isDeleting && displayText.length < currentRole.length) {
                setDisplayText(currentRole.slice(0, displayText.length + 1));
            } else if (!isDeleting && displayText.length === currentRole.length) {
                setTimeout(() => setIsDeleting(true), 1600); // pause when full word is shown
            } else if (isDeleting && displayText.length > 0) {
                setDisplayText(currentRole.slice(0, displayText.length - 1));
            } else {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            }
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, roleIndex]);

    return (
        <p className="text-lg sm:text-xl font-semibold text-slate-600 dark:text-slate-300 mt-1 min-h-[28px]">
            I am a{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
                {displayText}
            </span>
            <span className="inline-block w-[2px] h-5 bg-indigo-600 dark:bg-indigo-400 ml-1 align-middle animate-pulse" />
        </p>
    );
};