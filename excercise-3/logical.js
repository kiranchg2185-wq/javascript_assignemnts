function sclr_eligible() {
  m1 = Number(document.getElementById("math_score").value);
  m2 = Number(document.getElementById("science_score").value);
  eligibility = document.getElementById("sp_status");

  if (m1 !== 0 && m2 !== 0) {

    if (m1 >= 90 && m2 >= 85) {
      console.log(`Math score ${m1}`);
      console.log(`Science Score ${m2}`);
      console.log("Is student eligible: True");
      eligibility.textContent = "True";
    } else if (m1 < 90 && m2 < 85) {
      console.log(`Math score ${m1}`);
      console.log(`Science Score ${m2}`);
      console.log("Is student eligible: False");
      eligibility.textContent = "False";
    }else {
        console.log("Please enter a number greated than 0");
        eligibility.textContent = "Please enter a number greated than 0"
    }
  }
}
