class NeonCard extends HTMLElement {
  static get observedAttributes() {
    return ["title", "content", "month", "date", "hue", "image", "portrait"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.shadowRoot) {
      this.render();
    }
  }

  render() {
    const title = this.getAttribute("title") || "Card Title";
    const content = this.getAttribute("content") || "";
    const month = this.getAttribute("month") || "Neon";
    const date = this.getAttribute("date") || "3D";
    const hue = this.getAttribute("hue") || "0";
    const portrait = this.getAttribute("portrait");
    const image =
      this.getAttribute("image") ||
      "../img/image-card.avif";

    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="card-component.css">
      <div class="parent" style="--card-hue: ${hue}; --card-image: url('${image}')">
        <article class="card">
          <div class="content-box">
            <h1 class="card-title">${title}</h1>
            <p class="card-content">${content}</p>
            <button type="button" class="see-more">See More</button>
          </div>
          <div class="date-box${portrait ? " has-image" : ""}">
            ${
              portrait
                ? `<img class="date-image" src="${portrait}" alt="${title}">`
                : `<span class="month">${month}</span>
                   <span class="date">${date}</span>`
            }
          </div>
        </article>
      </div>
    `;

    this.shadowRoot.querySelector(".see-more").addEventListener("click", () => {
      const detailsUrl = new URL("details.html", document.baseURI);
      detailsUrl.searchParams.set("title", title);
      detailsUrl.searchParams.set("content", content);

      if (portrait) {
        detailsUrl.searchParams.set("portrait", portrait);
      }

      window.location.assign(detailsUrl);
    });
  }
}

customElements.define("neon-card", NeonCard);
