// validators.js

function validateUser({ name, age, email }) {
  if (!name || name.length < 3 || name.length > 20) {
    return "Name must be between 3 and 20 characters";
  }

  if (!age || age < 18) {
    return "Age must be 18 or older";
  }

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return "Invalid email format";
  }

  return null; 
}

module.exports = { validateUser };
