const bcrypt = require("bcryptjs");

const plainPassword = "Mnb@123Xyz!";

bcrypt.hash(plainPassword, 10).then((hashed) => {
  console.log("🔐 Hashed Password:", hashed);
});
