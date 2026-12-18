// this contains the heading and the diamond
import Heading from "../ui/Heading";

export default function OrgHeader() {
  return (
    <div className="h-[155px] md:h-[215px] lg:h-[225px] flex justify-center  pt-12 md:pt-16">
      <div className="md-108 w-full flex flex-wrap justify-center content-center items-center mb-16 my-12">
        <Heading
          title="ORGANIZERS"
          geometry="Heart"
          textClass="text-4xl sm:text-6xl"
        />

        {/* Add margin-bottom here */}
      </div>
    </div>
  );
}

