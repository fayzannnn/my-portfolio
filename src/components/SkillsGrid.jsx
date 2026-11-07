import { BrainCircuit, Code2, Database, KeyRound, Layers3, Network, PanelsTopLeft, Workflow, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { skillGroups } from "../data/skills";

const icons = [Code2, Layers3, Database, Wrench];
const skillIcons = {
  brain: BrainCircuit,
  database: Database,
  key: KeyRound,
  layout: PanelsTopLeft,
  network: Network,
  workflow: Workflow,
};

export default function SkillsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skillGroups.map((group, index) => {
        const Icon = icons[index] || Code2;
        return (
          <motion.article key={group.code} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }} className="panel p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3"><span className="rounded-xl border border-neon/20 bg-neon/[.06] p-2.5 text-neon"><Icon size={20} /></span><h3 className="font-display text-lg font-semibold">{group.title}</h3></div>
              <span className="font-mono text-xs text-zinc-600">{group.code}</span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => {
                const SkillIcon = skill.icon ? skillIcons[skill.icon] : null;
                return (
                  <li key={skill.name} className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[.02] px-3 py-2 text-xs text-zinc-300 transition hover:border-neon/30 hover:text-neon">
                    {skill.logo
                      ? <img src={skill.logo} alt="" aria-hidden="true" className="h-4 w-4 object-contain" />
                      : <SkillIcon size={16} aria-hidden="true" className="text-zinc-400" />}
                    {skill.name}
                  </li>
                );
              })}
            </ul>
          </motion.article>
        );
      })}
    </div>
  );
}
