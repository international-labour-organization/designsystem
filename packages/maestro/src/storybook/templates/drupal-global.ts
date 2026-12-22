const HEAD = `<script>
  window.Drupal = window.Drupal || { behaviors: {} };
  window.Drupal.attachBehaviors =
    window.Drupal.attachBehaviors ||
    function (context, settings) {
      context = context || document;
      settings = settings || window.drupalSettings || {};
      Object.keys(window.Drupal.behaviors).forEach(function (name) {
        var behavior = window.Drupal.behaviors[name];
        if (typeof behavior.attach !== "function") {
          return;
        }
        try {
          behavior.attach(context, settings);
        } catch (error) {
          console.error(error);
        }
      });
    };
</script>
`;

export { HEAD };
