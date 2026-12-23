export class GameWindow {
  constructor(title, text) {
    this.box = document.createElement("div");
    this.box.className = "window";

    this.bar = document.createElement("div");
    this.bar.className = "title-bar";
    this.bar.textContent = title;

    this.closeButton = document.createElement("button");
    this.closeButton.className = "close-button";
    this.closeButton.textContent = "X";
    this.closeButton.addEventListener("pointerdown", (event) =>
      event.stopPropagation(),
    );
    this.closeButton.addEventListener("click", () => this.close());
    this.bar.append(this.closeButton);

    this.body = document.createElement("p");
    this.body.textContent = text;

    this.box.append(this.bar, this.body);
    document.body.append(this.box);
    this.makeDraggable();
  }
  //close window on x
  close() {
    this.box.remove();
  }
  makeDraggable() {
    this.bar.addEventListener("pointerdown", (event) => {
      const gapX = event.clientX - this.box.offsetLeft;
      const gapY = event.clientY - this.box.offsetTop;

      const move = (event) => {
        const maxLeft = window.innerWidth - this.box.offsetWidth;
        const maxTop = window.innerHeight - this.box.offsetHeight;
        const left = Math.max(0, Math.min(event.clientX - gapX, maxLeft));
        const top = Math.max(0, Math.min(event.clientY - gapY, maxTop));

        this.box.style.left = `${left}px`;
        this.box.style.top = `${top}px`;
      };

      const stop = () => {
        this.bar.removeEventListener("pointermove", move);
      };

      this.bar.setPointerCapture(event.pointerId);
      this.bar.addEventListener("pointermove", move);
      this.bar.addEventListener("pointerup", stop, { once: true });
    });
  }
}
