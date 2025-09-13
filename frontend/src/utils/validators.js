// ✅ Email validation
export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

// ✅ Password validation
// Must be 8–16 chars, include at least 1 uppercase & 1 special char
export function validatePassword(password) {
  const re = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;
  return re.test(password);
}

// ✅ Name validation
// Must be 20–60 chars
export function validateName(name) {
  return name.length >= 20 && name.length <= 60;
}

// ✅ Address validation
// Must be <= 400 chars
export function validateAddress(address) {
  return address.length <= 400;
}
