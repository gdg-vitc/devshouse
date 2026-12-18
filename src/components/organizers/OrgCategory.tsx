import OrgCard from "./OrgCard/OrgCard";

interface Organizer {
  name: string;
  image: string;
  linkedin: string;
}

interface OrgCategoryProps {
  title: string;
  organizers: Organizer[];
  gridCols?: string;
}

export default function OrgCategory({
  title,
  organizers,
  gridCols = "grid-cols-1 md:grid-cols-3",
}: OrgCategoryProps) {
  return (
    <div className="w-full mb-16">
      {/* Category Title */}
      <h2 className="text-2xl md:text-5xl font-bold text-white text-center mb-12">
        {title}
      </h2>

      {/* Organizers Grid */}
      <div className={`grid ${gridCols} gap-12 justify-items-center`}>
        {organizers.map((organizer, index) => (
          <OrgCard
            key={`${organizer.name}-${index}`}
            name={organizer.name}
            image={organizer.image}
            linkedin={organizer.linkedin}
          />
        ))}
      </div>
    </div>
  );
}
