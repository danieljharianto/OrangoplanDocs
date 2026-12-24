// Main page: clips marked op-lazy load just before they scroll into view and pause when out of view.
document.addEventListener("DOMContentLoaded", function () {
  var videos = document.querySelectorAll("video.op-lazy");
  function start(video) {
    var playing = video.play();
    if (playing) playing.catch(function (error) {
      if (error.name === "NotAllowedError") video.controls = true;
    });
  }
  if (!("IntersectionObserver" in window)) { videos.forEach(start); return; }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) start(entry.target); else entry.target.pause();
    });
  }, { rootMargin: "200px 0px" });
  videos.forEach(function (video) { observer.observe(video); });
});
