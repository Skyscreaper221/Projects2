function fishingBoat(budget, season, fisherCount) {
  let price = 0;
  switch (season) {
    case "Spring":
      price = 3000;
      break;
    case "Summer": //
    case "Autumn": // не слагаме break защото цената за Summer / Autumn е една и съща и ги смята и двете по отделно
      price = 4200;
      break;

    case "Winter":
      price = 2600;
      break;
  }
  if (fisherCount <= 6) {
    price *= 0.9;
  } else if (fisherCount <= 11) {
    price *= 0.85;
  } else {
    price *= 0.75;
  }
  if (fisherCount % 2 === 0 && season !== "Autumn") {
    // модулно деление. Ако при деление на 2 остатъкът е 0, значи числото е четно.
    price *= 0.95;
  }
  if (budget >= price) {
    let moneyLeft = budget - price;
    console.log(`Yes! You have ${moneyLeft.toFixed(2)} leva left.`);
  } else {
    let moneyNeeded = price - budget;
    console.log(`Not enough money! You need ${moneyNeeded.toFixed(2)} leva.`);
  }
}
fishingBoat(3000, "Summer", 11);
