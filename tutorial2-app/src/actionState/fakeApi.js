// fakeApi.js
// Simulates a slow server so you can see the "pending" state.

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const subscribedEmails = ["test@gmail.com"];

export async function subscribeEmail(email) {
  await wait(1500);
  if (subscribedEmails.includes(email)) {
    throw new Error("This email is already subscribed");
  }
  subscribedEmails.push(email);
  return { email };
}

export async function saveProduct(product) {
  await wait(1500);
  return { ...product, id: Date.now() };
}
