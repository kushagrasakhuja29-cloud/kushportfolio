/*
  ADD YOUR WORK HERE.
  Put image files inside /images and video files inside /videos.
  For an image project use type: "image".
  For a video project use type: "video" and provide a video file path.
*/
const projects = [
  {
    title: "Concerts",
    category: "photography",
    type: "image",
    media: "images/photo-01.jpg",
    description: "A photographic study of everyday moments, light and the spaces in between.",
    year: "2026",
    accent: "#16cfe0"
  },
  {
    title: "Colour Studies",
    category: "photography",
    type: "image",
    media: "images/photo-02.jpg",
    description: "An exploration of colour, contrast and visual rhythm through photography.",
    year: "2026",
    accent: "#ff4fa3"
  },
  {
    title: "Movie posters",
    category: "posters",
    type: "image",
    media: "images/poster-01.png",
    description: "A graphic poster experiment exploring typography, scale and composition.",
    year: "2026",
    accent: "#d9f02b"
  },
  {
    title: "Type in Motion",
    category: "posters",
    type: "image",
    media: "images/poster-02.png",
    description: "A typographic composition built around expressive letterforms.",
    year: "2026",
    accent: "#8c42e8"
  },
  {
    title: "Motion Graphics",
    category: "video",
    type: "video",
    media: "videos/video-01.mp4",
    description: "motion graphic edit for the song stateside.",
    year: "2026",
    accent: "#ff7438"
  },
  {
    title: "Visual Diary",
    category: "video",
    type: "video",
    media: "videos/video-02.mp4",
    description: "A collection of moments edited into a short visual diary.",
    year: "2026",
    accent: "#16cfe0"
  }
];

const grid = document.getElementById("project-grid");
const modal = document.getElementById("project-modal");
const modalMedia = document.getElementById("modal-media");

function renderProjects(filter = "all") {
  const visible = projects.filter(project => filter === "all" || project.category === filter);
  grid.innerHTML = "";

  visible.forEach((project, index) => {
    const card = document.createElement("button");
    card.className = "project-card";
    card.type = "button";
    card.style.setProperty("--card-accent", project.accent || "#16cfe0");

    const thumb = document.createElement("div");
    thumb.className = "project-thumb";

    if (project.media && !project.media.includes("photo-") && !project.media.includes("poster-") && !project.media.includes("video-")) {
      // Custom paths are rendered normally below.
    }

    if (project.type === "video") {
      const video = document.createElement("video");
      video.src = project.media;
      video.muted = true;
      video.playsInline = true;
      video.preload = "metadata";
      thumb.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = project.media;
      img.alt = project.title;
      img.loading = "lazy";
      img.onerror = () => {
        thumb.innerHTML = `<div class="project-placeholder">${project.title}</div>`;
      };
      thumb.appendChild(img);
    }

    const meta = document.createElement("div");
    meta.className = "project-meta";
    meta.innerHTML = `<span>${project.category.replace("-", " & ")}</span><span>${project.year || ""}</span>`;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    card.append(thumb, meta, title, description);
    card.addEventListener("click", () => openProject(project));
    grid.appendChild(card);
  });

  if (!visible.length) grid.innerHTML = "<p>No projects in this category yet.</p>";
}

function openProject(project) {
  modalMedia.innerHTML = "";
  if (project.type === "video") {
    const video = document.createElement("video");
    video.src = project.media;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    modalMedia.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = project.media;
    img.alt = project.title;
    modalMedia.appendChild(img);
  }
  document.getElementById("modal-category").textContent = project.category.toUpperCase();
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-description").textContent = project.description;
  document.getElementById("modal-year").textContent = project.year || "";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalMedia.innerHTML = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

document.getElementById("modal-close").addEventListener("click", closeProject);
modal.addEventListener("click", event => {
  if (event.target === modal) closeProject();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeProject();
});

renderProjects();
