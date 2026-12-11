import { Text } from "@/shared/components/ui";
import type { TypographyToken } from "@/shared/utils/design-tokens";

interface TypographyShowcaseProps {
    typography: TypographyToken[];
}

const families = [
    {
        label: "Everything: headings, body, UI & labels",
        name: "Kanit",
        detail: "Weights 400–700. Reading text at 400, headings at 600.",
        font: "var(--font-sans)",
        accent: "var(--color-mustard-700)",
    },
];

export function TypographyShowcase({ typography }: TypographyShowcaseProps) {
    return (
        <section className="space-y-8">
            <div>
                <Text variant="h2" weight="bold" className="mb-2 block">Typography</Text>
                <Text variant="base" intent="secondary">
                    One family, Kanit, for everything: headings, body, UI and
                    labels.
                </Text>
            </div>

            {/* Font Families */}
            <div className="grid gap-4 md:grid-cols-2">
                {families.map((family) => (
                    <div
                        key={family.name}
                        className="bg-white rounded-xl shadow-sm border border-[var(--color-grey-200)] p-6"
                    >
                        <Text
                            variant="xs"
                            weight="semibold"
                            className="uppercase block"
                            style={{ color: family.accent }}
                        >
                            {family.label}
                        </Text>
                        <p
                            className="mt-3 text-2xl"
                            style={{ fontFamily: family.font, fontWeight: 600 }}
                        >
                            {family.name}
                        </p>
                        <Text variant="sm" intent="secondary" className="mt-2 block">
                            {family.detail}
                        </Text>
                        <p className="mt-4 text-3xl" style={{ fontFamily: family.font }}>
                            Aa Bb Cc 0123
                        </p>
                    </div>
                ))}
            </div>

            {/* Parsed size utilities */}
            <div className="bg-white rounded-xl shadow-sm border border-[var(--color-grey-200)] overflow-hidden">
                {typography.map((type, index) => (
                    <div
                        key={type.name}
                        className={`p-6 ${index !== typography.length - 1 ? "border-b border-[var(--color-grey-200)]" : ""
                            }`}
                    >
                        <div className="flex items-start justify-between gap-8">
                            <div className="flex-1 min-w-0">
                                <Text className={`mb-2 block ${type.className}`} intent="default">
                                    {type.sample}
                                </Text>
                            </div>
                            <div className="flex-shrink-0 text-right">
                                <Text weight="semibold" className="block">{type.name}</Text>
                                <Text variant="xs" intent="muted" className="font-mono mt-1 block">
                                    {type.size} / {type.weight} / {type.lineHeight}
                                </Text>
                                <Text variant="xs" className="mt-1 block text-[var(--color-brown-500)]">
                                    {type.note}
                                </Text>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
