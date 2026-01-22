const form = document.getElementById("markForm");
const resultBox = document.getElementById("result");


let index = 0;
setInterval(() => {
  document.body.style.backgroundImage = `url(${backgrounds[index]})`;
  index = (index + 1) % backgrounds.length;
}, 4000);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const marks = ["hindi","english","maths","science","sanskrit"]
    .map(id => Number(document.getElementById(id).value));

  if (!marks.every(m => m >= 0 && m <= 100)) {
    alert("Marks must be between 0 and 100");
    return;
  }

  const total = marks.reduce((a,b)=>a+b,0);
  const percentage = (total / 500) * 100;
  const grade = getGrade(percentage);

  document.getElementById("total").innerText = total;
  document.getElementById("percentage").innerText = percentage.toFixed(2)+"%";
  document.getElementById("grade").innerText = grade;

  resultBox.style.display = "block";
});

function getGrade(p){
  if(p>=90) return "A+";
  if(p>=80) return "A";
  if(p>=70) return "B";
  if(p>=60) return "C";
  if(p>=50) return "D";
  if(p>=33) return "E";
  return "F (Fail)";
}
