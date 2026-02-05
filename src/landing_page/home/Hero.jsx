import { Button } from "@/components/ui/button";
import Lottie from "lottie-react";
import heroAnim from "../../assets/images/web-designer-with-idea";

export default function Hero() {
  return (
    <div className="hero">
      <div className="flex m-5 ">
        <div className="intro p-5">
          <div className="flex-col mt-6 pt-6">
            <h1 className="text-5xl m-5 ">Build Fast, Scalable & Modern Digital Products </h1>
            <p className="text-3xl m-5 pt-5">
              We develop high-performance websites and mobile apps that help
              businesses grow faster.
            </p>
          </div>
          <div className="m-5">
            <Button>Let’s Explore</Button>
            <Button>Contact Us </Button>
          </div>
        </div>

        <div className="heroImg">
            <Lottie animationData={heroAnim} className="w-xl"></Lottie>
        </div>
      </div>
    </div>
  );
}
