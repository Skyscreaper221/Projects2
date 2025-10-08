function newHouse(flowerType, flowerCount, budget) {
  let price = 0;

  switch (flowerType) {
    case "Roses":
      price = flowerCount * 5;
      if (flowerCount > 80) {
        price *= 0.9; // - 10% отстъпка от крайната цена
      }
      break;

    case "Dahlias":
      price = flowerCount * 3.8;
      if (flowerCount > 90) {
        price *= 0.85; // - 15% отстъпка от крайната цена
      }
      break;
    case "Tulips":
      price = flowerCount * 2.8;
      if (flowerCount > 80) {
        price *= 0.85; // - 15% отстъпка от крайната цена
      }
      break;
    case "Narcissus":
      price = flowerCount * 3;
      if (flowerCount < 120) {
        price *= 1.15; // - цената се оскъпява с 15%
      }
      break;
    case "Gladiolus":
      price = flowerCount * 2.5;
      if (flowerCount < 80) {
        price *= 1.2; // - цената се оскъпява с 20%
      }
      break;
  }

  if (budget >= price) {
    let moneyLeft = budget - price;
    console.log(
      `Hey, you have a great garden with ${flowerCount} ${flowerType} and ${moneyLeft.toFixed(
        2
      )} leva left.`
    );
  } else {
    let moneyNeeded = price - budget;
    console.log(
      `Not enough money, you need ${moneyNeeded.toFixed(2)} leva more.`
    );
  }
}
newHouse("Roses", 55, 250);
