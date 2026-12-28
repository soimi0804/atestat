
document.body.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

const lightbox = document.getElementById("lightbox");

if (lightbox) {
  const largeImage = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");
  const closeButton = document.getElementById("close-lightbox");
  const pictures = document.querySelectorAll(".gallery-item");

  pictures.forEach(function (picture) {
    picture.addEventListener("click", function (event) {
      event.preventDefault();
      largeImage.src = picture.href;
      largeImage.alt = picture.querySelector("img").alt;
      caption.textContent = picture.dataset.caption;
      lightbox.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    lightbox.close();
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}

const quiz = document.getElementById("quiz");

if (quiz) {
  quiz.addEventListener("submit", function (event) {
    event.preventDefault();
    let score = 0;
    const answers = new FormData(quiz);

    if (answers.get("q1") === "a") score++;
    if (answers.get("q2") === "b") score++;
    if (answers.get("q3") === "a") score++;

    document.getElementById("score").textContent = "Rezultat: " + score + " din 3.";
  });
}

const contact = document.getElementById("contact-form");

if (contact) {
  contact.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("nume").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("mesaj").value.trim();
    const status = document.getElementById("status");

    if (!name || !email || message.length < 10) {
      status.textContent = "Completează numele, e-mailul și un mesaj de cel puțin 10 caractere.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "Introdu o adresă de e-mail validă.";
      return;
    }

    if (!contact.reportValidity()) return;

    const body = "Nume: " + name + "\nE-mail: " + email + "\n\n" + message;
    const link = "mailto:?subject=" + encodeURIComponent("Mesaj Pixel Atlas");
    status.textContent = "Mesajul este pregătit. Completează destinatarul în aplicația de e-mail.";
    window.location.href = link + "&body=" + encodeURIComponent(body);
  });
}
