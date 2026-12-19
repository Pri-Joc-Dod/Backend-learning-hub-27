/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
function cookRice(): void {
  console.log("Rice starting...");
  for (let i = 0; i < 300000000; i++) {}
  console.log("Rice done!");
}

cookRice();
console.log("Am Farouk yells at the next customer");

// Non-blocking version
function cookRiceAsync(): void {
  console.log("Rice starting...");
  setTimeout(() => {
    console.log("Rice done!");
  }, 1000);
}

cookRiceAsync();
console.log("Am Farouk yells at the next customer");

// cookRice() makes the whole program stuck in the loop, cookRiceAsync() hands the
// waiting to setTimeout and moves on, so the "yells" log runs immediately and
// "Rice done!" shows up later.

// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

function orderRice(callback: (message: string) => void): void {
  console.log("Calling the rice supplier...");
  setTimeout(() => {
    callback("Rice delivered!");
  }, 1000);
}

orderRice((message) => {
  console.log(message);
});
console.log("Am Farouk keeps serving customers while waiting");

// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

const koshariOrder = new Promise<string>((resolve) => {
  setTimeout(() => {
    resolve("Order ready! 🍝");
  }, 2000);
});

koshariOrder
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });

const sauceOrder = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    reject("We're out of da2a!");
  }, 1000);
});

sauceOrder.catch((error) => {
  console.log(error);
});

// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
        resolve("Rice ready");
    }, 1000);
  });
}

function getChickpeas(rice: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
        resolve("Chickpeas ready, rice was: " + rice);
    }, 1000);
  });
}

function getSauce(chickpeas: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
        resolve("Sauce added, previous: " + chickpeas);
    }, 1000);
  });
}

getRice()
  .then((rice) => getChickpeas(rice))
  .then((chickpeas) => getSauce(chickpeas))
  .then((order) => {
    console.log(order);
  })
  .catch((error) => {
    console.log(error);
  });

// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

async function makeKoshari(): Promise<void> {
  try {
    const rice = await getRice();
    const chickpeas = await getChickpeas(rice);
    const order = await getSauce(chickpeas);
    console.log(order);
  } catch (error) {
    console.log(error);
  }
}

makeKoshari();
