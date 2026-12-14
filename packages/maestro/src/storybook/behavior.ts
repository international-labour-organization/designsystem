declare global {
  interface Window {
    Drupal: {
      behaviors: Record<
        string,
        { attach?: (context: ParentNode, settings: object) => void }
      >;
      attachBehaviors: (context?: ParentNode, settings?: object) => void;
    };
  }
}

function BehaviorDecorator(storyFn: () => string) {
  const observer = new MutationObserver(() => {
    window.Drupal.attachBehaviors(wrapper);
    observer.disconnect();
  });

  const wrapper = document.createElement("div");
  observer.observe(wrapper, {
    childList: true,
    subtree: true,
  });

  wrapper.innerHTML = storyFn();

  return wrapper;
}
export { BehaviorDecorator };
