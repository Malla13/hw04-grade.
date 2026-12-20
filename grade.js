// სტუდენტების შეფასება

const score = 77;
let grade;

// შეფასება ქულის მიხედვით

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

// ჩააბარე თუ არა გამოცდა

const status = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
  case "A":
    message = "შესანიშნავი შედეგია!";
    break;
  case "B":
    message = "ძალიან კარგია.";
    break;
  case "C":
    message = "კარგი შედეგია.";
    break;
  case "D":
    message = "დამაკმაყოფილებელია.";
    break;
  case "E":
    message = "მინიმალური გამსვლელი შეფასებაა.";
    break;
  default:
    message = "სცადე თავიდან.";
    break;
}

console.log(
  `Score: ${score} | Grade: ${grade} | Status: ${status} | Message: ${message}`,
);
