
async function testAPI() {
  try {
    const response = await fetch("/api/start-game", {
      method: "POST"
    });

    const data = await response.json();

    alert(data.message);

  } catch (error) {
    alert("API Error: " + error.message);
  }
}

testAPI();
