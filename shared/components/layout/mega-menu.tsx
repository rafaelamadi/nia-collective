"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { useState } from "react";

import { practices } from "./nav-data";

interface MegaMenuProps {
    id: string;
}

export function MegaMenu({ id }: MegaMenuProps) {
    const [activeId, setActiveId] = useState(practices[0].id);
    const active = practices.find((practice) => practice.id === activeId) ?? practices[0];

    return (
        <div
            id={id}
            className="absolute inset-x-0 top-full border-b border-[var(--border-subtle)] bg-[var(--bg-page)]"
        >
            <div className="grid gap-12 px-5 py-8 lg:grid-cols-[1fr_1.4fr_1fr] lg:px-[var(--spacing-30)]">
                <ul className="flex flex-col">
                    {practices.map((practice) => {
                        const isActive = practice.id === active.id;

                        return (
                            <li key={practice.id}>
                                <Link
                                    href={practice.href}
                                    onMouseEnter={() => setActiveId(practice.id)}
                                    onFocus={() => setActiveId(practice.id)}
                                    className={`flex items-center gap-3 border-l-4 py-4 pl-6 pr-4 transition-colors ${
                                        isActive
                                            ? `${practice.tint} ${practice.bar}`
                                            : "border-transparent"
                                    }`}
                                >
                                    <span className="text-lg font-semibold text-[var(--text-primary)]">
                                        {practice.label}
                                    </span>
                                    {isActive && <ArrowRight size={20} weight="bold" />}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                <p className="max-w-[34rem] text-lg text-[var(--text-primary)]">
                    {active.description}
                </p>

                <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                        src={active.image}
                        alt={active.caption}
                        fill
                        sizes="(min-width: 1024px) 25vw, 100vw"
                        className="object-cover"
                    />
                    <span className="absolute bottom-4 left-4 bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]">
                        {active.caption}
                    </span>
                </div>
            </div>
        </div>
    );
}
