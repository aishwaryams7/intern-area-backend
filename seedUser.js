const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect("mongodb://localhost:27017/intern-area")
  .then(async () => {
    // 🔄 Remove existing user if any
    const existing = await User.findOne({ email: "test@example.com" });
    if (existing) {
      await User.deleteOne({ email: "test@example.com" });
      console.log("🗑️ Existing user removed.");
    }

    // ✅ Create a new user with a strong password
    const user = new User({
      name: "Test User",
      email: "test@example.com",
      password: "Mnb@123Xyz!",  // 💪 Stronger password
      role: "user"
    });

    await user.save();
    console.log("✅ Fresh test user created.");
    mongoose.disconnect();
  })
  .catch(err => {
    console.error("❌ Error:", err.message);
  });
