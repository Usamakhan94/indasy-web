"use client";
import Transition from "@/components/ui/text-appear";
import Image from "next/image";

const OurTeams = () => {
  return (
    <section className="py-12">
      <div className="container">
        <h5 className="sm:text-h5 text-base text-center text-primary font-semibold mb-4 sm:mx-0 mx-2">
          <Transition>{`Our Team`}</Transition>
        </h5>
        <h2 className="sm:text-h2 text-[24px] text-center font-semibold leading-tight max-w-2xl mx-auto mb-4">
          <Transition>The Awesome Team Behind Our Success </Transition>
        </h2>

        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="border p-4 rounded-[1.5rem] flex flex-col items-center gap-1 relative isolate overflow-hidden group">
            <div className="rounded-full">
              <Image
                src={"/male-placeholder.png"}
                alt=""
                width={220}
                height={220}
              />
            </div>
            <div className="w-full px-4">
              <h5 className="sm:text-h5 text-[24px] font-semibold leading-tight">
                <Transition>Kumail Shayad Haider</Transition>
              </h5>
              <h6 className="sm:text-base text-sm font-semibold text-primary-foreground leading-tight">
                <Transition>CEO</Transition>
              </h6>
            </div>
            <div className="absolute w-full h-full bg-black/50 top-0 left-0 group-hover:translate-x-0 translate-x-[100%] transition-all duration-300 flex justify-center items-center gap-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurTeams;
