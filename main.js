var name = "Kareem";
var gpa = 2.9;

function yourResult(name, gpa) {
  var result = "";
  if (gpa < 3) {
    result = "You failed the exam";
  } else {
    result = "You passed the exam";
  }

  return "Welcome " + name + " Your gpa:" + gpa + ", " + result;
}

console.log(yourResult(name, gpa));
