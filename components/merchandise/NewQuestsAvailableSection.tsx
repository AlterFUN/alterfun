import { QuestCard } from '@/components/molecules';

export default function NewQuestsAvailableSection() {
  return (
    <section className="bg-white px-4 sm:px-8 lg:px-20 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl md:text-2xl text-black mb-2">
            New Quests Available
          </h2>
          <p className="text-sm text-muted">
            Complete quests to earn more rewards and unlock bigger exchange
            merchandise opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
          <QuestCard id="1" />
          <QuestCard id="2" />
          <QuestCard id="3" />
        </div>
      </div>
    </section>
  );
}
