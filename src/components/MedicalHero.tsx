import Image from "next/image";

export function MedicalHero() {
  return (
    <div data-testid="medical-hero" className="relative mx-auto w-full max-w-xl rotate-1 rounded-2xl bg-white p-2 shadow-[0_12px_32px_#73300e22,6px_7px_0_#e9ae39] sm:rotate-2 sm:p-2.5">
      <Image
        src="/events/fall-2026/mixer-group.jpg"
        alt="Georgia Tech and Emory students together at the LMSA+ mixer"
        width={3648}
        height={2432}
        sizes="(max-width: 767px) 92vw, (max-width: 1280px) 48vw, 576px"
        className="h-auto w-full rounded-lg"
        priority
      />
    </div>
  );
}
