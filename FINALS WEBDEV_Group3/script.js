function slide(direction) {
  const track = document.getElementById('track');
  track.scrollBy({
    left: direction * track.clientWidth,
    behavior: 'smooth'
  });
}