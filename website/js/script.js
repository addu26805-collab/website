document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_2d06b9d",
    "template_fh9jz1g",
    this
  ).then(
    function() {
      alert("✅ Email sent successfully!");
      document.getElementById("contactForm").reset();
    },
    function(error) {
      alert("❌ Failed to send email");
      console.log(error);
    }
  );
});
