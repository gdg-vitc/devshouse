import OrgHeader from "./OrgHeader";
import OrgCategory from "./OrgCategory";
import OrgCard from "./OrgCard/OrgCard";
import {
  leadOrganisers,
  techOrganisers,
  organisers,
  facultyCoordinator,
} from "@/data/Organizers";

export default function Org() {
  return (
    <section className="px-5 sm:px-10 md:px-[10vw]" id="organizers">
      <OrgHeader />

      <OrgCategory
        title="Lead Organisers"
        organizers={leadOrganisers}
        gridCols="grid-cols-1 md:grid-cols-3"
      />

      <OrgCategory
        title="Tech Organisers"
        organizers={techOrganisers}
        gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      />

      <div className="w-full mb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
          Co-Organisers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 justify-items-center mb-12">
          {organisers.slice(0, 8).map((organizer, index) => (
            <OrgCard
              key={`${organizer.name}-${index}`}
              name={organizer.name}
              image={organizer.image}
              linkedin={organizer.linkedin}
            />
          ))}
        </div>
        <div className="flex justify-center md:gap-48 flex-wrap flex-col gap-12 md:flex-row">
          {organisers.slice(8).map((organizer, index) => (
            <OrgCard
              key={`${organizer.name}-${index + 8}`}
              name={organizer.name}
              image={organizer.image}
              linkedin={organizer.linkedin}
            />
          ))}
        </div>
      </div>

      {/* Faculty Coordinator */}
      <div className="w-full mb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
          Faculty Coordinator
        </h2>
        <div className="grid grid-cols-1 place-items-center">
          <OrgCard
            name={facultyCoordinator.name}
            image={facultyCoordinator.image}
            linkedin={facultyCoordinator.linkedin}
          />
        </div>
      </div>
    </section>
  );
}
