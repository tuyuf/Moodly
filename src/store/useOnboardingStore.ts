// FILE: src/store/useOnboardingStore.ts
import { create } from 'zustand';

const STORAGE_KEY = 'moodly.onboarding.v1';

type OnboardingStep = 'mood' | 'reasons' | 'reflection' | 'save';

interface OnboardingState {
    hasCompletedOnboarding: boolean;
    isOnboardingActive: boolean;
    currentStep: OnboardingStep;
    startOnboarding: () => void;
    nextStep: () => void;
    skipOnboarding: () => void;
    completeOnboarding: () => void;
}

const STEP_ORDER: OnboardingStep[] = ['mood', 'reasons', 'reflection', 'save'];

// Load onboarding state from localStorage
function loadOnboardingState(): { hasCompleted: boolean } {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            return { hasCompleted: parsed.hasCompleted ?? false };
        }
    } catch {
        // Silent fail
    }
    return { hasCompleted: false };
}

// Persist onboarding state
function persistOnboarding(hasCompleted: boolean) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ hasCompleted }));
    } catch {
        // Silent fail
    }
}

export const useOnboardingStore = create<OnboardingState>((set, get) => {
    const initial = typeof window === 'undefined'
        ? { hasCompleted: false }
        : loadOnboardingState();

    return {
        hasCompletedOnboarding: initial.hasCompleted,
        isOnboardingActive: false,
        currentStep: 'mood',

        startOnboarding: () => {
            if (!get().hasCompletedOnboarding) {
                set({ isOnboardingActive: true, currentStep: 'mood' });
            }
        },

        nextStep: () => {
            const { currentStep, isOnboardingActive } = get();
            if (!isOnboardingActive) return;

            const currentIndex = STEP_ORDER.indexOf(currentStep);
            if (currentIndex < STEP_ORDER.length - 1) {
                set({ currentStep: STEP_ORDER[currentIndex + 1] });
            } else {
                // Complete onboarding after last step
                get().completeOnboarding();
            }
        },

        skipOnboarding: () => {
            persistOnboarding(true);
            set({
                hasCompletedOnboarding: true,
                isOnboardingActive: false
            });
        },

        completeOnboarding: () => {
            persistOnboarding(true);
            set({
                hasCompletedOnboarding: true,
                isOnboardingActive: false
            });
        },
    };
});
