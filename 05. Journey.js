function journey(budget, season) {
  let destination = "";
  let typeHoliday = "";
  let spentMoney = 0;

  if (budget <= 100) {
    destination = "Bulgaria";
    if (season === "summer") {
      typeHoliday = "Camp";
      spentMoney = budget * 0.3;
    } else if (season === "winter") {
      typeHoliday = "Hotel";
      spentMoney = budget * 0.7;
    }
  } else if (budget <= 1000) {
    destination = "Balkans";
    if (season === "summer") {
      typeHoliday = "Camp";
      spentMoney = budget * 0.4;
    } else if (season === "winter") {
      typeHoliday = "Hotel";
      spentMoney = budget * 0.8;
    }
  } else {
    destination = "Europe";
    typeHoliday = "Hotel";
    spentMoney = budget * 0.9;
  }

  console.log(`Somewhere in ${destination}`);
  console.log(`${typeHoliday} - ${spentMoney.toFixed(2)}`);
}
journey(50, "summer");
