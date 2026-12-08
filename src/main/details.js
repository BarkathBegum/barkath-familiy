const params = new URLSearchParams(window.location.search);
const title = params.get("title");
const content = params.get("content");
const portrait = params.get("portrait");
const detailsCard = document.querySelector(".details-card");

if (title === null || content === null) {
  document.querySelector(".details-error").hidden = false;
} else {
  const titleElement = document.querySelector(".details-title");
  const contentElement = document.querySelector(".details-content");
  const portraitElement = document.querySelector(".details-portrait");

  document.title = `${title} | Profile Details`;
  titleElement.textContent = title;
  contentElement.textContent = content;

  if (portrait) {
    portraitElement.src = portrait;
    portraitElement.alt = `Photo of ${title}`;
  } else {
    portraitElement.hidden = true;
  }

  detailsCard.hidden = false;
}
