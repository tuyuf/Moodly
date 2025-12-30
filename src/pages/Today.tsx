// FILE: src/pages/Today.tsx
import React, { useState, useEffect } from "react";
import PageLayout from "../components/layout/PageLayout";
import { MoodIconRow } from "../components/landing/MoodIconRow";
import { EmotionalMirror } from "../components/landing/EmotionalMirror";
import { GuidedReflection } from "../components/landing/GuidedReflection";
import { ReasonTags } from "../components/landing/ReasonTags";
import { QuickSummary } from "../components/landing/QuickSummary";
import { MoodPieChart } from "../components/landing/MoodPieChart";
import { RecentMoments } from "../components/landing/RecentMoments";
import { SpotlightOverlay } from "../components/onboarding/SpotlightOverlay";
import { useMoodStore } from "../store/useMoodStore";
import { useMoodEntriesStore } from "../store/useMoodEntriesStore";
import { useInsightsStore } from "../store/useInsightsStore";
import { useAuthStore } from "../store/useAuthStore";
import { useOnboardingStore } from "../store/useOnboardingStore";

const Today: React.FC = () => {
  const { selectedMoodId, selectedReasons, reflection, reset } = useMoodStore();
  const { saveMood, isSaving, fetchEntries, entries, error: saveError, clearError } = useMoodEntriesStore();
  const { refreshAll } = useInsightsStore();
  const { isAuthenticated } = useAuthStore();
  const { hasCompletedOnboarding, startOnboarding, completeOnboarding, nextStep, currentStep, isOnboardingActive } = useOnboardingStore();
  const [saved, setSaved] = useState(false);

  // Fetch entries on mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchEntries();
      refreshAll();
    }
  }, [isAuthenticated, fetchEntries, refreshAll]);

  // First-time detection: no entries = new user
  const isFirstTimeUser = entries.length === 0;

  // Auto-expand for first-time users OR when mood is selected
  const showDetailSections = isFirstTimeUser || !!selectedMoodId;

  // Start onboarding for first-time users who haven't completed it
  useEffect(() => {
    if (isFirstTimeUser && !hasCompletedOnboarding && isAuthenticated) {
      // Small delay to let the page render first
      const timer = setTimeout(() => {
        startOnboarding();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isFirstTimeUser, hasCompletedOnboarding, isAuthenticated, startOnboarding]);

  // Clear error when mood changes
  useEffect(() => {
    if (saveError) {
      clearError();
    }
  }, [selectedMoodId, selectedReasons, reflection]);

  // Handle save
  const handleSave = async () => {
    if (!selectedMoodId || isSaving) return;

    const success = await saveMood(selectedMoodId, reflection || "", selectedReasons);

    if (success) {
      setSaved(true);

      // Complete onboarding on first successful save
      if (isOnboardingActive) {
        completeOnboarding();
      }

      // Refresh insights data after save completes
      await refreshAll();

      setTimeout(() => {
        reset();
        setSaved(false);
      }, 1500);
    }
  };

  // Handle mood selection - advance onboarding if active
  useEffect(() => {
    if (isOnboardingActive && selectedMoodId && currentStep === 'mood') {
      nextStep();
    }
  }, [selectedMoodId, isOnboardingActive, currentStep, nextStep]);

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <PageLayout>
      <div className="px-5 py-6 flex flex-col gap-5">

        {/* Hero Card - Daily Reflection */}
        <section className="glass-panel-strong p-6 animate-fade-in overflow-hidden relative">
          {/* Decorative gradient orbs */}
          <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br from-yellow-200/30 to-orange-200/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-32 h-32 rounded-full bg-gradient-to-tr from-purple-200/30 to-pink-200/20 blur-3xl" />

          <div className="relative">
            {/* Header */}
            <div className="mb-6">
              <p className="text-sm text-secondary mb-1 animate-fade-in">{getGreeting()} ✨</p>
              <h1 className="font-serif-display text-2xl leading-tight text-primary">
                How are you feeling<br />
                <span className="italic">right now?</span>
              </h1>
            </div>

            {/* Mood Selection - Spotlight Target */}
            <div id="onboarding-mood" className="py-4">
              <MoodIconRow />
            </div>

            {/* Emotional Mirror - animated entrance */}
            {showDetailSections && selectedMoodId && (
              <div className="mt-4 animate-slide-up">
                <EmotionalMirror />
              </div>
            )}

            {/* Reason Tags - Spotlight Target */}
            {showDetailSections && (
              <div id="onboarding-reasons" className="mt-5 animate-slide-up" style={{ animationDelay: "0.1s" }}>
                <ReasonTags />
              </div>
            )}

            {/* Guided Reflection - Spotlight Target */}
            {showDetailSections && (
              <div id="onboarding-reflection" className="mt-5 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <GuidedReflection />
              </div>
            )}

            {/* Error message */}
            {saveError && (
              <div className="mt-4 p-3 rounded-xl bg-orange-50 border border-orange-200 animate-fade-in">
                <p className="text-sm text-orange-700">{saveError}</p>
              </div>
            )}

            {/* Save Button - Spotlight Target */}
            {showDetailSections && (
              <div id="onboarding-save" className="mt-6 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                <button
                  onClick={handleSave}
                  disabled={saved || !selectedMoodId || isSaving}
                  className={`w-full transition-all duration-300 ${saved ? "btn-secondary" : "btn-primary"}`}
                >
                  {saved ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Saved
                    </span>
                  ) : isSaving ? (
                    "Saving..."
                  ) : (
                    "Save this moment"
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Quick Insight - minimal version for landing */}
        <QuickSummary />

        {/* Weekly Mood Distribution */}
        <MoodPieChart />

        {/* Recent Entries */}
        <RecentMoments />

        {/* Gentle Closure */}
        <section className="text-center py-4 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <p className="text-sm text-muted italic animate-pulse-soft">
            Every feeling matters. We're here. 💫
          </p>
        </section>

      </div>

      {/* Spotlight Overlay for Onboarding */}
      <SpotlightOverlay />
    </PageLayout>
  );
};

export default Today;