function onTimeForTheExam(examHour, examMinute, arrivalHour, arrivalMinute) {
  let examTime = examHour * 60 + examMinute;
  let arrivalTime = arrivalHour * 60 + arrivalMinute;
  let diff = arrivalTime - examTime;

  let absDiff;
  if (diff < 0) {
    absDiff = -diff;
  } else {
    absDiff = diff;
  }

  let status;
  if (diff > 0) {
    status = "Late";
  } else if (diff >= -30) {
    status = "On time";
  } else {
    status = "Early";
  }

  let hours = (absDiff / 60) | 0;
  let minutes = absDiff % 60;

  let message = "";

  if (absDiff > 0) {
    if (hours > 0) {
      if (minutes < 10) {
        minutes = "0" + minutes;
      }
      message = hours + " " + minutes + " hours";
    } else {
      message = minutes + " minutes";
    }

    if (diff < 0) {
      message += " before the start";
    } else {
      message += " after the start";
    }
  }

  console.log(status);
  if (message !== "") {
    console.log(message);
  }
}
onTimeForTheExam(9, 30, 9, 50);
