const router = require("express").Router();
const Event = require("../models/Event");

router.get("/", async (req, res) => {
  const { search, category, location } = req.query;

  let q = {};
  if (search) q.name = { $regex: search, $options: "i" };
  if (category) q.category = category;
  if (location) q.location = location;

  const events = await Event.find(q);
  res.json(events);
});

router.get("/:id", async (req, res) => {
  const event = await Event.findById(req.params.id);
  res.json(event);
});

module.exports = router;
