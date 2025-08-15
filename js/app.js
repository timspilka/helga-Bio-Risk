(function() {
  const slideCount = document.querySelectorAll(".phone-container__content-slide").length;
  let currentSlideIndex = 0;
  let slideTimeout = false;

  window.addEventListener("wheel", e => {
    if (!slideTimeout) {
      slideTimeout = true;
      setTimeout(() => {
        slideTimeout = false;
      }, "500");
      if (e.deltaY > 0) {
        console.log(currentSlideIndex);
        if (currentSlideIndex < slideCount - 1) {
          document.querySelectorAll(".content-slide-"+currentSlideIndex+"").forEach(el => el.classList.add("content-slide--deactivated-upper"));
          document.querySelectorAll("body").forEach(el => el.classList.remove("body--slide-"+currentSlideIndex+""));
          currentSlideIndex++;
          document.querySelectorAll(".content-slide-"+currentSlideIndex+"").forEach(el => el.classList.remove("content-slide--deactivated-under"));
          document.querySelectorAll("body").forEach(el => el.classList.add("body--slide-"+currentSlideIndex+""));

        }

      } else if (e.deltaY < 0) {
        if  (currentSlideIndex > 0) {
          document.querySelectorAll(".content-slide-"+currentSlideIndex+"").forEach(el => el.classList.add("content-slide--deactivated-under"));
          document.querySelectorAll("body").forEach(el => el.classList.remove("body--slide-"+currentSlideIndex+""));
          currentSlideIndex--;
          document.querySelectorAll(".content-slide-"+currentSlideIndex+"").forEach(el => el.classList.remove("content-slide--deactivated-upper"));
          document.querySelectorAll("body").forEach(el => el.classList.add("body--slide-"+currentSlideIndex+""));


        }
      }
    }

  }, { passive: true });

  document.addEventListener('click', (e) => {
    const footer = document.querySelector('footer');
    if (footer) footer.classList.add('hidden');
  });

})();


