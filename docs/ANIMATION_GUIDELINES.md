# Animation guidelines

`SmoothScrollProvider` dynamically imports `startMotion` on fine-pointer screens at least 768px wide when reduced motion is off. It guards in-flight imports and responds to viewport and preference changes. Smaller and touch-first screens retain native scrolling and CSS anchor transitions as permitted by the motion preference.

`startMotion` owns the Lenis instance, GSAP ticker, and ScrollTrigger instances. Lenis has its own automatic frame loop disabled. The ticker calls Lenis in milliseconds, and Lenis scroll events update ScrollTrigger. CSS and native links handle anchor movement and history.

Hero timing, lightweight parallax, one-time reveals, and project batching run within the GSAP context. Register delayed tweens with the same context. Use brief transform transitions and preserve text contrast during motion. Cleanup reverts the context, removes the ticker callback and subscription, and destroys Lenis on unmount or a media query change.

Color scheme changes update CSS custom properties. Keep theme context reads out of the motion provider and animation setup so theme changes preserve the GSAP context, Lenis state, and scroll offset. Apply hero parallax to the decorative grid layer. Keep the portrait itself stable during scroll.

Reference the [Lenis integration](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger) for ticker and scroll-event behavior.
