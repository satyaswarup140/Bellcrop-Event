const router = require("express").Router();
const protect = require("../middleware/protect");
const Registration = require("../models/Registration");
const Event = require("../models/Event");

router.post("/:eventId", protect, async (req, res) => {
  const exists = await Registration.findOne({
    user: req.user._id,
    event: req.params.eventId
  });

  if (exists) return res.json({ msg: "Already registered" });

  const count = await Registration.countDocuments({
    event: req.params.eventId
  });

  const event = await Event.findById(req.params.eventId);
  if (count >= event.capacity)
    return res.json({ msg: "Event full" });

  await Registration.create({
    user: req.user._id,
    event: req.params.eventId
  });

  res.json({ msg: "Registered" });
});

router.get("/my", protect, async (req, res) => {
  const regs = await Registration.find({ user: req.user._id })
    .populate("event");

  res.json(regs);
});

module.exports = router;
