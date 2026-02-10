function checkTemperature() {
  const input = document.getElementById("temperature").value;
  const result = document.getElementById("result");
  const temperature = Number(input);

  if (input === "" || isNaN(temperature)) {
    result.innerText = "Please enter a numeric temperature value (°C).";
    return;
  }

  let message = "";

  if (temperature < -10 || temperature > 60) {
    message = "Invalid temperature range.";
  } else if (temperature < 10) {
    message = "Too Cold – Growth slows and succulents may suffer cold damage.";
  } else if (temperature >= 10 && temperature < 18) {
    message = "Cool – Safe, but growth may be slower.";
  } else if (temperature >= 18 && temperature <= 30) {
    message = "Ideal – Perfect temperature range for healthy succulents.";
  } else if (temperature > 30 && temperature <= 35) {
    message = "Warm – Acceptable, but ensure good airflow and watering.";
  } else {
    message = "Too Hot – Risk of heat stress and dehydration.";
  }

  result.innerText = message;
}
