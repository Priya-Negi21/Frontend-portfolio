const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value;

  alert(`Thank you ${name}! Your message has been sent successfully.`);

  form.reset();
});