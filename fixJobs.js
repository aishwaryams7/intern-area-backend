const mongoose = require("mongoose");
const Job = require("./models/Job"); // Make sure this path is correct based on your backend structure

mongoose.connect("mongodb://localhost:27017/intern-area", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function fixJobs() {
  try {
    const jobs = await Job.find({ postedBy: { $exists: false } });

    for (let job of jobs) {
      job.postedBy = "687366ecb648bfd83de21856"; // ✅ Your recruiter ID
      await job.save();
    }

    console.log("✅ All jobs fixed with postedBy");
    mongoose.disconnect();
  } catch (err) {
    console.error("❌ Error fixing jobs:", err);
  }
}

fixJobs();
