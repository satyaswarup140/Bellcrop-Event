const mongoose = require("mongoose");
require("dotenv").config();

const Event = require("./models/Event");

const events = [
{ name:"React Conf", organizer:"Meta", location:"Delhi", date:new Date(), description:"React Event", capacity:50, category:"Tech" },
{ name:"Node Summit", organizer:"OpenJS", location:"Bangalore", date:new Date(), description:"Node.js Deep Dive", capacity:80, category:"Tech" },
{ name:"AI Expo", organizer:"TechWorld", location:"Hyderabad", date:new Date(), description:"AI & ML", capacity:120, category:"Tech" },
{ name:"Startup Meetup", organizer:"YC", location:"Mumbai", date:new Date(), description:"Startup Talks", capacity:60, category:"Business" },
{ name:"Music Fest", organizer:"LiveNation", location:"Goa", date:new Date(), description:"Live Music", capacity:200, category:"Music" },
{ name:"DesignCon", organizer:"Adobe", location:"Pune", date:new Date(), description:"Design Systems", capacity:70, category:"Design" },
{ name:"CyberSec Day", organizer:"Cisco", location:"Delhi", date:new Date(), description:"Security", capacity:90, category:"Tech" },
{ name:"Cloud Expo", organizer:"AWS", location:"Bangalore", date:new Date(), description:"Cloud", capacity:150, category:"Tech" },
{ name:"DevOps Bootcamp", organizer:"Docker", location:"Chennai", date:new Date(), description:"DevOps", capacity:40, category:"Tech" },
{ name:"Blockchain Meet", organizer:"Web3 Org", location:"Mumbai", date:new Date(), description:"Blockchain", capacity:55, category:"Tech" },

{ name:"Photography Walk", organizer:"Canon", location:"Delhi", date:new Date(), description:"Photo Tour", capacity:25, category:"Art" },
{ name:"Yoga Camp", organizer:"FitLife", location:"Rishikesh", date:new Date(), description:"Wellness", capacity:35, category:"Health" },
{ name:"Food Carnival", organizer:"Zomato", location:"Kolkata", date:new Date(), description:"Food Fest", capacity:300, category:"Food" },
{ name:"Gaming Expo", organizer:"ESports", location:"Hyderabad", date:new Date(), description:"Gaming", capacity:180, category:"Gaming" },
{ name:"Finance Summit", organizer:"FinTech", location:"Mumbai", date:new Date(), description:"Finance Talks", capacity:90, category:"Business" },
{ name:"Marketing World", organizer:"HubSpot", location:"Delhi", date:new Date(), description:"Marketing", capacity:85, category:"Business" },
{ name:"Robotics Fair", organizer:"IIT", location:"Chennai", date:new Date(), description:"Robotics", capacity:65, category:"Tech" },
{ name:"Data Science Day", organizer:"Kaggle", location:"Bangalore", date:new Date(), description:"Data Science", capacity:110, category:"Tech" },
{ name:"AR VR Expo", organizer:"Unity", location:"Pune", date:new Date(), description:"AR/VR", capacity:75, category:"Tech" },
{ name:"Open Source Meet", organizer:"GitHub", location:"Remote", date:new Date(), description:"OSS", capacity:500, category:"Tech" }
];

async function seed() {
  try {
    console.log("Connecting to Mongo...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("Mongo Connected for seeding");

    await Event.deleteMany({});
    console.log("Old events cleared");

    await Event.insertMany(events);
    console.log("Seeded 20 events successfully");

    await mongoose.disconnect();
    process.exit(0);

  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
