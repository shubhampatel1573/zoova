import SectionTitle from "../../SectionTitle";
import ServiceDescription from "../ServiceDescription";
import ServiceTitle from "../ServiceTitle";
import WebDescription from "./WebDescription";
import WebServices from "./WebServices";

export default function Website() {
  return (
    <>
      <SectionTitle title="Our Services" />
      <ServiceTitle title="Website Development" />
      <ServiceDescription description="Create high-performance web animations with Motion’s easy-to-use API — from simple transforms to advanced interactive gestures." />
      <div className="flex gap-2">
        <WebDescription />
        <WebServices />
      </div>
    </>
  );
}
