import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function startMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const scope = gsap.context((context) => {
    const lenis = new Lenis({ autoRaf: false, anchors: false });
    const unsubscribe = lenis.on("scroll", ScrollTrigger.update);
    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    gsap.ticker.add(tick);

    const progress = document.querySelector<HTMLElement>("[data-scroll-progress]");
    if (progress) {
      gsap.to(progress, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      });
    }

    if (window.scrollY < 40 && !window.location.hash) {
      gsap.from("[data-hero]", {
        y: 16,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }

    const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    reveals
      .filter((element) => element.getBoundingClientRect().top > window.innerHeight * 0.95)
      .forEach((element) => {
        gsap.from(element, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, once: true, start: "top 92%" },
        });
      });

    ScrollTrigger.batch("[data-project-card]", {
      start: "top 94%",
      once: true,
      onEnter: (cards) =>
        context.add(() => {
          gsap.fromTo(
            cards,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.58,
              stagger: 0.075,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        }),
    });

    ScrollTrigger.batch("[data-skill-card]", {
      start: "top 94%",
      once: true,
      onEnter: (cards) =>
        context.add(() => {
          gsap.fromTo(
            cards,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.52,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        }),
    });

    gsap.to("[data-parallax]", {
      y: 28,
      scale: 1.04,
      ease: "none",
      scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
    });

    return () => {
      gsap.ticker.remove(tick);
      unsubscribe();
      lenis.destroy();
    };
  });
  return () => scope.revert();
}
