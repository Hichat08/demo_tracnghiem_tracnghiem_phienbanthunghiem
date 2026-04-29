const answersPart1 = {
  q1: "C",
  q2: "B",
  q3: "C",
  q4: "C",
  q5: "B",
  q6: "B",
  q7: "A",
  q8: "B",
  q9: "C",
  q10: "C",
  q11: "C",
  q12: "B",
  q13: "A",
  q14: "A",
  q15: "C",
  q16: "B",
  q17: "C",
  q18: "B",
  q19: "A",
  q20: "B",
  q21: "A",
  q22: "C",
  q23: "A",
  q24: "C",
  q25: "A",
  q26: "D",
  // thêm tiếp
};

const answersPart2 = {
  q1: { A: true, B: true, C: false, D: false },
  q2: { A: true, B: true, C: false, D: true },
  q3: { A: true, B: false, C: true, D: false },
  q4: { A: true, B: false, C: true, D: true },
  q5: { A: true, B: false, C: true, D: true },
};

function chamDiem() {
  const part1Max = 5;
  const part1Count = 26;
  const part1Point = part1Max / part1Count;
  let score1 = 0;

  for (let i = 1; i <= part1Count; i++) {
    const answerKey = `q${i}`;
    const selected = document.querySelector(
      `input[name="${answerKey}"]:checked`,
    );
    if (selected && selected.value === answersPart1[answerKey]) {
      score1 += part1Point;
    }
  }

  let score2 = 0;
  for (let i = 1; i <= 5; i++) {
    const answerKey = `q${i}`;
    const correctMap = answersPart2[answerKey];
    let correctCount = 0;

    for (const option of ["A", "B", "C", "D"]) {
      const selected = document.querySelector(
        `input[name="${answerKey}_${option}"]:checked`,
      );
      if (!selected) {
        continue;
      }
      const userValue = selected.value === "true";
      if (userValue === correctMap[option]) {
        correctCount += 1;
      }
    }

    if (correctCount === 1) score2 += 0.1;
    else if (correctCount === 2) score2 += 0.25;
    else if (correctCount === 3) score2 += 0.5;
    else if (correctCount === 4) score2 += 1;
  }

  const total = score1 + score2;
  const resultText = `Tổng điểm: ${total.toFixed(2)} điểm`;
  const ketqua = document.getElementById("ketqua");
  ketqua.innerText = resultText;
  ketqua.classList.add("score-box");
}

function shuffleAll() {
  renderQuiz(true);
  const ketqua = document.getElementById("ketqua");
  ketqua.innerText = "";
  ketqua.classList.remove("score-box");
}
