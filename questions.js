const examData = {
  "title": "😍ĐỀ SỐ 163 - NGUYÊN HÀM VÀ TÍCH PHÂN💗",
  "password": "",
  "timeLimitMinutes": 20,
  "maxAttempts": "",
  "unlimitedAfterMins": 0,

  "images": {
    "Q1": "", 
    "Q2": "", 
    "Q3": "", 
    "Q4": "", 
    "Q5": "",
    "Q6": "", 
    "Q7": "", 
    "Q8": "", 
    "Q9": "", 
    "Q10": "",
    "Q11": "", 
    "Q12": "", 
    "Q13": ""
  },

  "questions": [
    // PHẦN I: TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN
    {
      "id": 1,
      "type": "multiple_choice",
      "question": "Nguyên hàm $F(x)$ của hàm số $f(x) = 2\\sin x - \\cos x$ thỏa mãn $F\\left(\\frac{\\pi}{3}\\right) = -\\frac{\\sqrt{3}}{2}$ là:",
      "imageKey": "Q1",
      "options": [
        "$F(x) = 2\\cos x - \\sin x - 1$",
        "$F(x) = 2\\cos x + \\sin x - 1 - \\sqrt{3}$",
        "$F(x) = -2\\cos x - \\sin x + 1$",
        "$F(x) = -2\\cos x - \\sin x - 1$"
      ],
      "correct": 2,
      "explanation": "Đáp án đúng là C."
    },
    {
      "id": 2,
      "type": "multiple_choice",
      "question": "Cho hàm số $f(x)$ thỏa mãn $f'(x) = 3 - 5\\cos x$ và $f(0) = 5$. Mệnh đề nào dưới đây đúng?",
      "imageKey": "Q2",
      "options": [
        "$f(x) = 3x - 5\\sin x - 5$",
        "$f(x) = 3x + 5\\sin x + 5$",
        "$f(x) = 3x + 5\\sin x + 2$",
        "$f(x) = 3x - 5\\sin x + 5$"
      ],
      "correct": 3,
      "explanation": "Đáp án đúng là D."
    },
    {
      "id": 3,
      "type": "multiple_choice",
      "question": "Cho hàm số $y = f(x)$ có đạo hàm là $f'(x) = e^x + 2x + 1, \\forall x \\in \\mathbb{R}$ và $f(0) = 1$. Biết $F(x)$ là một nguyên hàm của $f(x)$ thỏa mãn $F(1) = e$. Tính $F(0)$.",
      "imageKey": "Q3",
      "options": [
        "$\\frac{5}{6}$",
        "$-\\frac{1}{6}$",
        "$\\frac{1}{6}$",
        "$-\\frac{5}{6}$"
      ],
      "correct": 2,
      "explanation": "Đáp án đúng là C."
    },
    {
      "id": 4,
      "type": "multiple_choice",
      "question": "Cho $f(x)$ là hàm số liên tục trên $\\mathbb{R}$. Mệnh đề nào sau đây đúng?",
      "imageKey": "Q4",
      "options": [
        "$\\int f(x)dx = f'(x) + C$",
        "$\\int f'(x)dx = f(x) + C$",
        "$\\int f'(x)dx = f(x)$",
        "$\\int f''(x)dx = f'(x) + C$"
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },
    {
      "id": 5,
      "type": "multiple_choice",
      "question": "Cho biết $\\int_{0}^{\\frac{\\pi}{2}} (4 - \\sin x)dx = a\\pi + b$, với $a, b$ là các số nguyên. Tính $a + b$.",
      "imageKey": "Q5",
      "options": [
        "1",
        "-4",
        "6",
        "3"
      ],
      "correct": 0,
      "explanation": "Đáp án đúng là A."
    },
    {
      "id": 6,
      "type": "multiple_choice",
      "question": "Phát biểu nào sau đây là đúng?",
      "imageKey": "Q6",
      "options": [
        "$\\int F'(x)dx = F(x) + C$",
        "$\\int F(x)dx = F'(x) + C$",
        "$\\int F(x)dx = F(x) + C$",
        "$\\int F'(x)dx = F'(x) + C$"
      ],
      "correct": 0,
      "explanation": "Đáp án đúng là A."
    },
    {
      "id": 7,
      "type": "multiple_choice",
      "question": "Phát biểu nào sau đây là đúng?",
      "imageKey": "Q7",
      "options": [
        "$\\int e^{-3x}dx = e^{-3x} + C$",
        "$\\int e^{-3x}dx = -\\frac{1}{3}e^{-3x} + C$",
        "$\\int e^{-3x}dx = \\frac{1}{3}e^{-3x} + C$",
        "$\\int e^{-3x}dx = -\\frac{1}{3}e^{-3x}$"
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },
    {
      "id": 8,
      "type": "multiple_choice",
      "question": "Tính tích phân sau: $\\int_{-2}^{0} (x - e^{-x})dx$",
      "imageKey": "Q8",
      "options": [
        "$1 - e^2$",
        "$-1 + e^2$",
        "$1 + e^2$",
        "$-1 - e^2$"
      ],
      "correct": 3,
      "explanation": "Đáp án đúng là D."
    },
    {
      "id": 9,
      "type": "multiple_choice",
      "question": "Tính tích phân sau: $\\int_{0}^{2} (x\\sqrt{x} - x)dx$",
      "imageKey": "Q9",
      "options": [
        "$\\frac{8\\sqrt{2}}{5} + 2$",
        "$\\frac{8\\sqrt{2}}{5} - 2$",
        "$\\frac{8\\sqrt{2}}{5} - 3$",
        "$\\frac{8\\sqrt{2}}{3} - 2$"
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },
    {
      "id": 10,
      "type": "multiple_choice",
      "question": "Tính tích phân sau: $\\int_{1}^{2} \\left(\\frac{3}{1 - 2x}\\right)dx$",
      "imageKey": "Q10",
      "options": [
        "$3\\ln 2 + \\frac{1}{2}$",
        "$\\frac{-3\\ln 3}{2}$",
        "$-3\\ln 2 + \\frac{3}{2}$",
        "$-3\\ln 2 + \\frac{1}{2}$"
      ],
      "correct": 1,
      "explanation": "Đáp án đúng là B."
    },

    // PHẦN II: TRẮC NGHIỆM ĐÚNG SAI
    {
      "id": 11,
      "type": "true_false",
      "question": "Cho hàm số $f(x) = x^3 - 3x^2 + 2x - 1$ và $F(x) = \\int f(x)dx$. Xét tính đúng sai của các mệnh đề sau:",
      "imageKey": "Q11",
      "statements": [
        {
          "id": "a",
          "statement": "$F'(x) = x^3 - 3x^2 + 2x - 1.$",
          "correct": true
        },
        {
          "id": "b",
          "statement": "Hàm số $y = \\frac{1}{4}x^4 - x^3 + x^2 - x$ là một nguyên hàm của hàm số $f(x).$",
          "correct": true
        },
        {
          "id": "c",
          "statement": "$F(x) = \\frac{1}{4}x^4 - x^3 + x^2 - x.$",
          "correct": false
        },
        {
          "id": "d",
          "statement": "Biết $F(x)$ là một nguyên hàm của hàm số $f(x)$ thỏa mãn $F(0) = 1.$ Khi đó $F(1) = \\frac{5}{4}.$",
          "correct": false
        }
      ]
    },

    // PHẦN III: TRẢ LỜI NGẮN
    {
      "id": 12,
      "type": "short_answer",
      "question": "Cho hàm số $F(x)$ là một nguyên hàm của hàm số $f(x) = 3x^2 - 4x + 1$ và $F(2) = 2$. Tính $F(3)$.",
      "imageKey": "Q12",
      "correctAnswer": "12",
      "explanation": "Đáp án chính xác là 12."
    },
    {
      "id": 13,
      "type": "short_answer",
      "question": "Biết tích phân $I = \\int_{0}^{4} (3e^x + 4x)dx = a \\cdot e^b + c$ với $a, b, c$ là số nguyên. Tính giá trị $a + b + c$.",
      "imageKey": "Q13",
      "correctAnswer": "36",
      "explanation": "Đáp án chính xác là 36."
    }
  ]
};