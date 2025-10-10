const { JWT_SECRET } = require("../../config.js")

const jwt = require("jsonwebtoken");
function verifyToken(token) {
  try {
    const verification = jwt.verify(token, JWT_SECRET);
    if (verification) {
      return true;
    }
    return false;
  }
  catch {
    return false;
  }
}

function generateToken(id, publicKey) {

  return jwt.sign({ id, publicKey }, JWT_SECRET, { expiresIn: "24h" });

}

module.exports = { verifyToken, generateToken }
