function placeDeliveryOrder(isRestaurantOpen) {
  return new Promise((resolve, reject) => {
    console.log("Order placed. Rider is on the way...");

    setTimeout(() => {
      if (isRestaurantOpen) {
        resolve("Biryani delivered to your door!");
      } else {
        reject("Order cancelled: restaurant closed.");
      }
    }, 2000);
  });
}
console.log("after the setTimeout running")

async function trackOrder() {
  try {
    const status = await placeDeliveryOrder(true);
    console.log("Delivered:", status);
    console.log("Now opening the box and eating!");
  } catch (error) {
    console.log("Problem:", error);
    console.log("Refund initiated.");
  }
}
trackOrder();

