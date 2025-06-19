import AnimatedText from '@/components/AnimatedText';
import TimeBoxContainer from '@/components/dashboard/TimeBoxContainer';
import { CoupleContextData } from '@/contexts/CoupleContext';

export default function TimeTrackerCard({
  coupleContext,
}: {
  coupleContext: CoupleContextData;
}) {
  return (
    <div className="relative mb-14 w-full overflow-hidden rounded-3xl bg-gradient-to-br from-white via-rose-50 to-pink-100 p-8 shadow-2xl ring-1 ring-rose-200/30 sm:mb-16 md:mb-18 md:p-10 lg:mb-20 lg:p-12 xl:mb-22 xl:p-14">
      <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-gradient-to-br from-rose-200/40 to-pink-300/30 blur-3xl sm:h-96 sm:w-96 lg:h-[28rem] lg:w-[28rem]"></div>
      <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-gradient-to-tr from-rose-200/40 to-pink-300/30 blur-3xl sm:h-96 sm:w-96 lg:h-[28rem] lg:w-[28rem]"></div>

      {/* Additional decorative elements */}
      <div className="absolute top-8 right-8 h-4 w-4 animate-pulse rounded-full bg-rose-300/60"></div>
      <div className="absolute top-16 right-16 h-2 w-2 animate-pulse rounded-full bg-pink-400/60 delay-300"></div>
      <div className="absolute bottom-8 left-8 h-3 w-3 animate-pulse rounded-full bg-rose-400/60 delay-700"></div>

      <div className="relative flex flex-col items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8">
        <section className="mb-6 text-center sm:mb-8 md:mb-10 lg:mb-12">
          <h1 className="font-love text-5xl leading-tight text-slate-800 drop-shadow-xl text-shadow-lg sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
            <AnimatedText text={coupleContext.coupleName} />
          </h1>
        </section>

        <TimeBoxContainer
          relationshipStartDate={coupleContext.relationshipStartDate}
        />
      </div>
    </div>
  );
}
