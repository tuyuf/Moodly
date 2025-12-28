import React from "react";

type Props = {
  onOpenReflection: () => void;
};

export const HeroSection: React.FC<Props> = ({ onOpenReflection }) => {
  return (
    <section className="px-4 pt-6">
      <div className="bg-[#F3E6DF] rounded-3xl px-6 pt-6 pb-8">
        <p className="text-sm text-neutral-500 mb-2">
          Daily reflection
        </p>

        <h1 className="text-3xl leading-snug font-serif text-neutral-900">
          How are you feeling{" "}
          <span className="italic text-neutral-500">
            right now
          </span>
          ?
        </h1>

        {/* Journal trigger */}
        <button
          onClick={onOpenReflection}
          className="
            mt-6
            w-full
            flex items-center justify-between
            bg-[#EFE3DC]
            rounded-full
            px-5
            py-4
            text-neutral-400
          "
        >
          <span>Your reflection...</span>
          <span className="text-lg">→</span>
        </button>
      </div>
    </section>
  );
};
