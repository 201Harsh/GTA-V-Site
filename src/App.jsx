import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useEffect, useState } from "react";

const App = () => {
  const [ShowContent, setShowContent] = useState(false);
  const [currentIdx, setcurrentIdx] = useState(1);
  const [nextIdx, setnextIdx] = useState(0);
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".v-mask-group", {
      duration: 1.8,
      rotate: 3,
      transformOrigin: "center center",
      ease: "power2.out",
    });
    tl.to(".v-mask-group", {
      duration: 1.2,
      scale: 10,
      delay: -1.8,
      transformOrigin: "center center",
      ease: "expo.inOut",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          setShowContent(true);
          document.querySelector(".svg").remove();
          this.kill();
        }
      },
    });
  });

  const cImages = (index) => `./c${index}.png`;

  useEffect(() => {
    const interval = setInterval(() => {
      setcurrentIdx((prev) => (prev === 3 ? 1 : prev + 1));
    }, 10000);

    return () => {
      clearInterval(interval);
    };
  }, [currentIdx]);

  useGSAP(() => {
    const tl = gsap.timeline();
    gsap.to(".characters", {
      duration: 0.7,
      scale: 1.3,
      rotate: 0,
      opacity: 1,
      y: "-115%",
      ease: "back.out(1.7)",
    });
  }, [ShowContent, currentIdx]);

  useEffect(() => {
    if (!ShowContent) return;

    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", (e) => {
      const MouseX = (e.clientX / window.innerWidth - 0.5) * 40;

      gsap.to(".text", {
        x: `${MouseX}%`,
      });

      gsap.to(".sky", {
        x: MouseX * 0.5,
      });

      gsap.to(".bg", {
        x: MouseX * 1.7,
      });

    });
  }, [ShowContent]);

  return (
    <>
      <div className="svg h-screen fixed top-0 left-0 z-[100] w-full flex justify-center items-center bg-black overflow-hidden">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="vMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="v-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="200"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  V
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./loader.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#vMask)"
          />
        </svg>
      </div>
      {ShowContent && (
        <div className="main w-full bg-black">
          <div className="w-full h-screen landing relative overflow-hidden">
            <div className="images h-screen w-full relative">
              <img
                src="./bg.png"
                alt=""
                className="h-full w-full bg scale-[1.2] object-cover absolute top-0 left-0 z-[20]"
              />
              <img
                src="./sky.png"
                alt=""
                className="h-full w-full sky object-cover scale-[1.2] absolute top-0 left-0 z-[10]"
              />
              <div className="text flex flex-col gap-3 text-white text-[12rem] absolute top-5 left-1/2 -translate-x-1/2 z-[20] text-center">
                <h3 className="font-bold leading-none -ml-40">Grand</h3>
                <h3 className="font-bold leading-none ml-40">Theft</h3>
                <h3 className="font-bold leading-none -ml-40">Auto V</h3>
              </div>
              <img
                src={cImages(currentIdx)}
                alt=""
                className="absolute characters h-full scale-[0.3] -bottom-[155%] opacity-0 left-1/2 -translate-x-1/2 z-[30]"
              />
            </div>
          </div>
          <div className="bg-black h-screen w-full">
          </div>
        </div>
      )}
    </>
  );
};

export default App;
