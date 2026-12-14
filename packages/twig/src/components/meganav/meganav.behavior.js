import MegaNav from "./meganav";

Drupal.behaviors.meganav = {
  attach() {
    Array.prototype.forEach.call(
      document.querySelectorAll(`[data-loadcomponent="MegaNav"]`),
      (element) => {
        if (!element.dataset.jsProcessed) {
          new MegaNav(element);
          element.dataset.jsProcessed = true;
        }
      }
    );
  },
};
