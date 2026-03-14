import { EmpowerCreatorsCard } from '@/components/molecules';
import { empowerCreatorsData } from '@/data/dummy';

export function EmpowerCreatorsSection() {
  return (
    <div className="bg-creators">
      <section className="max-w-7xl mx-auto  px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12 lg:px-16 lg:py-16 ">
        <div className="flex flex-col gap-y-6 max-w-7xl mx-auto">
          <p className=" text-center font-bold text-black font-dela-gothic-one text-lg sm:text-xl md:text-2xl lg:text-3xl">
            How AlterFUN Empower Creators
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {empowerCreatorsData.map((card) => (
              <EmpowerCreatorsCard key={card.number} {...card} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
