import Benefit from "@/components/Benefit";
import Faq from "@/components/Faq";
import Growth from "@/components/Growth";
import Hero from "@/components/Hero";
import Private from "@/components/Private";
import Roadmap from "@/components/Roadmap";
import Share from "@/components/Share";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <Benefit />
      <Private />
      <Growth />
      <div className="bg-[url('/assets/images/png/sectionsbg.png')] bg-center bg-cover bg-no-repeat w-full ">
        <Roadmap />
        <Share />
        <Faq />
      </div>
    </>
  );
}
