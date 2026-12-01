
async function startGame() {
  try {
    const response = await fetch("/api/start-game.js", {
      method: "POST"
    });

    const data = await response.json();

    console.log(data);
    alert(data.message);
  } catch (error) {
    console.error("API Error:", error);
  }
}
