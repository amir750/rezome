const  typingEffect = document.querySelector('.typing-effect');

const  typewriter = new Typewriter(typingEffect, {
  loop: true,
  delay: 75,
});

typewriter
  .pauseFor(2500)
  .typeString('من امیرحسین هستم')
  .pauseFor(1000)
  .deleteAll()
  .typeString('طراح وتوسعه‌دهنده وب')
  .pauseFor(1000)
  .deleteAll()
  .typeString('برنامه‌نویس فرانت اند')
  .pauseFor(1000)
  .start();

