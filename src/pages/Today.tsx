import React, { useState } from "react";
import PageLayout from "../components/layout/PageLayout";
import { HeroSection } from "../components/landing/HeroSection";
import { MoodIconRow } from "../components/landing/MoodIconRow";

const Today: React.FC = () => {
  const [showReflection, setShowReflection] = useState(false);
  const [reflection, setReflection] = useState("");

  return (
    <PageLayout>
      {/* HERO */}
      <HeroSection
        onOpenReflection={() => setShowReflection(true)}
      />

      {/* MOOD */}
      <section className="mt-10 px-6">
        <MoodIconRow />
      </section>

      {/* REFLECTION */}
      {showReflection && (
        <section className="mt-10 px-6">
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="If you'd like, say more..."
            className="
              w-full
              resize-none
              rounded-3xl
              bg-[#F1EEE9]
              px-6
              py-5
              text-neutral-700
              placeholder-neutral-400
              focus:outline-none
              min-h-[96px]
            "
          />
        </section>
      )}

      {/* CLOSE */}
      <section className="mt-20 mb-24 text-center">
        <p className="text-neutral-400">
          That’s enough for today
        </p>
      </section>
    </PageLayout>
  );
};

export default Today;
