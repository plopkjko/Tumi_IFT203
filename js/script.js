document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let error = document.getElementById("error");

  if (name === "" || email === "") {
    error.textContent = "Please fill in all required fields.";
    error.style.color = "red";
  } else {
    error.textContent = "Message sent successfully!";
    error.style.color = "green";
  }
});
