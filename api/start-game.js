
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const result = {
    message: "Game Started Successfully!",
    score: 100
  };

  return res.status(200).json(result);
}
