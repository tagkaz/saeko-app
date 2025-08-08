document.getElementById("send-btn").addEventListener("click", async () => {
  const question = document.getElementById("question").innerText.replace("英訳して：", "").trim();
  const answer = document.getElementById("answer").value;

  const res = await fetch("/check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, answer })
  });

  const data = await res.json();

  if (data.error) {
    document.getElementById("result").innerText = data.error;
    document.getElementById("result").classList.add("error");
  } else {
    document.getElementById("result").innerText = data.result;
    document.getElementById("result").classList.remove("error");
  }
});
