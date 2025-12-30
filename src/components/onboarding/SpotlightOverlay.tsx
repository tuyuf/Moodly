// FILE: src/components/onboarding/SpotlightOverlay.tsx
import { useOnboardingStore } from "../../store/useOnboardingStore";
import { useEffect, useState, useRef } from "react";

interface SpotlightRect {
    top: number;
    left: number;
    width: number;
    height: number;
}

const STEP_CONTENT: Record<string, { text: string; position: 'above' | 'below' }> = {
    mood: {
        text: "Start by choosing how you feel right now.",
        position: 'below'
    },
    reasons: {
        text: "What's behind this feeling? You can choose more than one.",
        position: 'below'
    },
    reflection: {
        text: "If you want, put your thoughts into words.",
        position: 'above'
    },
    save: {
        text: "Save this moment to reflect on it later.",
        position: 'above'
    }
};

export function SpotlightOverlay() {
    const { isOnboardingActive, currentStep, skipOnboarding, nextStep } = useOnboardingStore();
    const [spotlightRect, setSpotlightRect] = useState<SpotlightRect | null>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    // Find and track the target element position
    useEffect(() => {
        if (!isOnboardingActive) return;

        const targetId = `onboarding-${currentStep}`;
        const updatePosition = () => {
            const element = document.getElementById(targetId);
            if (element) {
                const rect = element.getBoundingClientRect();
                setSpotlightRect({
                    top: rect.top,
                    left: rect.left,
                    width: rect.width,
                    height: rect.height
                });
            }
        };

        updatePosition();
        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition, true);

        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
        };
    }, [isOnboardingActive, currentStep]);

    if (!isOnboardingActive || !spotlightRect) return null;

    const stepContent = STEP_CONTENT[currentStep];
    const stepNumber = ['mood', 'reasons', 'reflection', 'save'].indexOf(currentStep) + 1;

    // Calculate text position
    const textTop = stepContent.position === 'above'
        ? spotlightRect.top - 80
        : spotlightRect.top + spotlightRect.height + 20;

    return (
        <div ref={overlayRef} className="fixed inset-0 z-[100] pointer-events-auto">
            {/* Dim overlay with cutout */}
            <svg className="absolute inset-0 w-full h-full">
                <defs>
                    <mask id="spotlight-mask">
                        <rect x="0" y="0" width="100%" height="100%" fill="white" />
                        <rect
                            x={spotlightRect.left - 8}
                            y={spotlightRect.top - 8}
                            width={spotlightRect.width + 16}
                            height={spotlightRect.height + 16}
                            rx="16"
                            fill="black"
                        />
                    </mask>
                </defs>
                <rect
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                    fill="rgba(0, 0, 0, 0.6)"
                    mask="url(#spotlight-mask)"
                />
            </svg>

            {/* Highlighted area border */}
            <div
                className="absolute rounded-2xl ring-4 ring-white/50 ring-offset-2 pointer-events-none animate-pulse-soft"
                style={{
                    top: spotlightRect.top - 8,
                    left: spotlightRect.left - 8,
                    width: spotlightRect.width + 16,
                    height: spotlightRect.height + 16
                }}
            />

            {/* Guide text */}
            <div
                className="absolute left-4 right-4 flex flex-col items-center gap-3 animate-fade-in pointer-events-auto"
                style={{ top: textTop }}
            >
                <div className="glass-panel-strong px-5 py-4 max-w-sm text-center">
                    <p className="text-xs text-muted mb-1">Step {stepNumber} of 4</p>
                    <p className="text-primary font-medium">{stepContent.text}</p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={skipOnboarding}
                        className="px-4 py-2 text-sm text-secondary hover:text-primary transition-colors"
                    >
                        Skip guide
                    </button>
                    <button
                        onClick={nextStep}
                        className="px-4 py-2 text-sm bg-white/80 text-primary rounded-full font-medium hover:bg-white transition-colors"
                    >
                        {currentStep === 'save' ? 'Got it' : 'Next'}
                    </button>
                </div>
            </div>
        </div>
    );
}
