import type { Equipment } from '../data/equipment';
import { equipmentCategories } from '../data/equipment';
import { Img } from './Img';

export default function EquipmentCard({ e, compact = false }: { e: Equipment; compact?: boolean }) {
  const cat = equipmentCategories.find((c) => c.id === e.category);
  return (
    <article id={`eq-${e.id}`} className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-cloud-steel bg-white shadow-[0_1px_0_rgba(8, 24, 72,.04)] transition-shadow hover:shadow-panel">
      <div className="relative">
        <Img src={e.image} alt={e.imageAlt} className="aspect-[4/3]" sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
        <span className="tag absolute left-3 top-3 border-white/40 bg-navy/80 text-white backdrop-blur">{cat?.code} · {cat?.name}</span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-eq-name text-navy">{e.name}</h3>
        <p className="mt-2 text-caption text-navy/80">{e.description}</p>
        {!compact && (
          <p className="mt-3 border-t border-cloud-steel pt-3 text-caption text-brushed-steel">
            <span className="eyebrow mr-1.5 text-steel-blue">Used for</span>
            {e.application}
          </p>
        )}
        {compact && <p className="mt-2 text-caption text-brushed-steel"><span className="font-semibold text-steel-blue">Used for:</span> {e.application}</p>}
      </div>
    </article>
  );
}
