(() => {
  const measurementId = "G-R7YMT8ST02";
  if (!measurementId || location.origin !== "https://franciscovillacis.github.io") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", measurementId);

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  document.head.append(tag);
})();
