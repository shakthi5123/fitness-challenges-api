import express from "express";
const router = express.Router();

let challenges = [
  {
    id: 1,
    title: "Run 20km in a week",
    category: "running",
    difficulty: "medium",
    target: 20,
    unit: "km",
    createdAt: "2025-08-01T09:00:00.000Z",
    participants: [],
  },
  {
    id: 2,
    title: "Do 100 push-ups in 7 days",
    category: "strength",
    difficulty: "easy",
    target: 100,
    unit: "pushups",
    createdAt: "2025-08-05T10:00:00.000Z",
    participants: [],
  },
];

// CREATE a challenge
router.post("/", (req, res) => {
  const newChallenge = { id: challenges.length + 1, ...req.body };
  challenges.push(newChallenge);
  res.status(201).json(newChallenge);
});

// READ all with filters, sorting, pagination
router.get("/", (req, res) => {
  let results = challenges;
  const { category, difficulty, sort, page = 1, limit = 10 } = req.query;

  // Filters
  if (category) {
    results = results.filter(
      (f) => f.category.toLowerCase() === category.toLowerCase()
    );
  }
  if (difficulty) {
    results = results.filter(
      (f) => f.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }

  // Sorting
  if (sort) {
    results.sort((a, b) =>
      a[sort] < b[sort] ? -1 : a[sort] > b[sort] ? 1 : 0
    );
  }

  // Pagination
  const start = (page - 1) * limit;
  const end = start + Number(limit);
  const paginatedResults = results.slice(start, end);

  res.json({
    total: results.length,
    page: Number(page),
    limit: Number(limit),
    data: paginatedResults,
  });
});

// READ one
router.get("/:id", (req, res) => {
  const challenge = challenges.find((c) => c.id === Number(req.params.id));
  if (!challenge) return res.status(404).json({ message: "Challenge not found" });
  res.json(challenge);
});

// UPDATE
router.patch("/:id", (req, res) => {
  const challenge = challenges.find((c) => c.id === Number(req.params.id));
  if (!challenge) return res.status(404).json({ message: "Challenge not found" });
  Object.assign(challenge, req.body);
  res.json(challenge);
});

// DELETE
router.delete("/:id", (req, res) => {
  challenges = challenges.filter((f) => f.id !== Number(req.params.id));
  res.json({ message: "Challenge deleted" });
});

export default router;