function calculateAge() {
  const birthdate = document.getElementById("birthdate").value;
  const result = document.getElementById("result");
  const nextBday = document.getElementById("next-birthday");
  const progress = document.getElementById("progress");
  const ageText = document.getElementById("age-text");

  if (!birthdate) {
    result.innerHTML = "⚠️ Please select your date of birth.";
    nextBday.innerHTML = "";
    return;
  }

  const birth = new Date(birthdate);
  const today = new Date();

  if (birth > today) {
    result.innerHTML = "🚫 You entered a future date!";
    nextBday.innerHTML = "";
    return;
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  result.innerHTML = `🎉 You are <b>${years}</b> years, <b>${months}</b> months, and <b>${days}</b> days old.`;

  // Next birthday countdown
  let nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  const diff = nextBirthday - today;
  const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
  nextBday.innerHTML = `🎂 Your next birthday is in <b>${daysLeft}</b> days!`;

  // Circular progress (age % of 100)
  const percent = Math.min((years / 100) * 100, 100);
  const dashOffset = 440 - (440 * percent) / 100;

  progress.style.strokeDashoffset = dashOffset;
  ageText.innerText = `${Math.floor(percent)}%`;
}

// live clock
setInterval(() => {
  const now = new Date();
  document.getElementById("clock").innerText = now.toLocaleTimeString();
}, 1000);
