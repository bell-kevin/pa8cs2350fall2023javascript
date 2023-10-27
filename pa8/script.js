function printMenu() {
  var mainDish = document.getElementById("mainDish").value;
  var sideDish1 = document.getElementById("sideDish1").value;
  var sideDish2 = document.getElementById("sideDish2").value;

  var menuMessage = `The menu for dinner tonight includes ${mainDish}, ${sideDish1}, and ${sideDish2}.`;

  document.getElementById("menuOutput").innerHTML = menuMessage;
}

function computeAverage() {
  var quiz1 = parseFloat(document.getElementById("quiz1").value);
  var quiz2 = parseFloat(document.getElementById("quiz2").value);
  var quiz3 = parseFloat(document.getElementById("quiz3").value);

  var average = (quiz1 + quiz2 + quiz3) / 3;

  document.getElementById("averageOutput").innerHTML = `The average score is ${average.toFixed(1)}`;
}

function computeSphereVolume() {
  var radius = parseFloat(document.getElementById("sphereRadius").value);
  var volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

  document.getElementById("volumeOutput").innerHTML = `The volume of a sphere with radius ${radius} is ${volume.toFixed(2)}`;
}
