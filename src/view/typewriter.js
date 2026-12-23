//gives the typing effect
export function typeText(element, text) {
  let shown = 0;
  const timer = setInterval(() => {
    shown = shown + 1;
    element.textContent = text.slice(0, shown);
    if (shown >= text.length) {
      clearInterval(timer);
    }
  }, 50);
  //let player skip text
  const skip = () => {
    shown = text.length;
  };

  //on skip
  //document.addEventListener("click", skip, { once: true });
  document.addEventListener("keydown", skip, { once: true });
}
