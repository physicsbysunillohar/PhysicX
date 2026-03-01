function askAI() {
  let question = document.getElementById("question").value;

  if (question.trim() === "") {
    alert("Please enter a question.");
    return;
  }

  document.getElementById("response").innerHTML =
    "<h3>AI Response:</h3> This is a demo response. AI integration coming soon.";
}
