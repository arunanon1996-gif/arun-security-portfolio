import AchievementCard from "./AchievementCard";
import { achievements } from "@/data/achievements";
import Reveal from "@/components/ui/Reveal";

export default function AchievementsWall() {
  return (
    <section id="achievements" className="py-24 bg-white">
	<Reveal>

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-blue-600 font-medium">
            ACHIEVEMENTS
          </p>

          <h2
            className="
            mt-4
            text-5xl
            font-bold
            text-slate-900
            "
          >
            Recognition & Growth
          </h2>

          <p
            className="
            mt-6
            text-xl
            text-slate-500
            "
          >
            Continuous learning,
            security excellence,
            and professional growth.
          </p>

        </div>

        <div
          className="
          mt-20
          grid
          sm:grid-cols-2
          lg:grid-cols-4
          gap-8
          "
        >
          {achievements.map((item) => (
            <AchievementCard
              key={item.title}
              {...item}
            />
          ))}
        </div>

      </div>
	</Reveal>
    </section>
  );
}