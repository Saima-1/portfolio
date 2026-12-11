document.addEventListener("DOMContentLoaded", () => {
  const revealSections = document.querySelectorAll(".reveal-section");

  if ("IntersectionObserver" in window && revealSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealSections.forEach((sec) => observer.observe(sec));
  } else {
    revealSections.forEach((sec) => sec.classList.add("is-visible"));
  }

  // Project Preview Modal Logic
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-project-title");
  const modalTag = document.getElementById("modal-project-tag");
  const modalImage = document.getElementById("modal-project-image");
  const modalDesc = document.getElementById("modal-project-desc");
  const closeBtn = document.getElementById("close-project-modal");
  const doneBtn = document.getElementById("modal-done-btn");

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  document.querySelectorAll(".project-trigger").forEach((card) => {
    card.addEventListener("click", () => {
      if (!modal) return;
      modalTitle.textContent = card.dataset.title || "Project";
      modalTag.textContent = card.dataset.tag || "Web Project";
      modalImage.src = card.dataset.image || "";
      modalImage.alt = card.dataset.title || "Project preview";
      modalDesc.textContent = card.dataset.desc || "";
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  doneBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalButtonText = submitButton?.textContent;
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      try {
        const response = await fetch("https://formsubmit.co/ajax/alihaansari126@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: contactForm.elements.name.value,
            email: contactForm.elements.email.value,
            message: contactForm.elements.message.value,
            _subject: "New message from your portfolio"
          })
        });
        const result = await response.json();

        if (!response.ok || result.success !== "true") {
          throw new Error("Message could not be sent");
        }

        if (window.Swal) {
          await Swal.fire({
            icon: "success",
            title: "Thank you for contacting me!",
            text: "Your message has been sent successfully. I'll get back to you soon.",
            confirmButtonText: "OK",
            confirmButtonColor: "#a855f7",
            background: "#110824",
            color: "#ffffff"
          });
        }
        contactForm.reset();
      } catch (error) {
        if (window.Swal) {
          Swal.fire({
            icon: "error",
            title: "Message not sent",
            text: "Something went wrong. Please try again or email me directly.",
            confirmButtonColor: "#a855f7",
            background: "#110824",
            color: "#ffffff"
          });
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalButtonText;
        }
      }
    });
  }
});
