// Dietetics Deck case studies
// DRAFT: have each case reviewed by a registered dietitian and checked against current guidance before wider release.
const scenarios = [
  {
    "id": "case-must-01",
    "level": "fresh",
    "topic": "Malnutrition screening",
    "title": "Mr Evans, 78, on the medical ward",
    "stem": "Mr Evans is admitted with a chest infection. He weighs 49 kg and is 1.67 m tall (BMI 17.6). He tells you he has lost about 7% of his body weight unintentionally over the last 3 months. He has been eating normally in the days before admission and is expected to continue eating.",
    "reference": "BAPEN: The 'Malnutrition Universal Screening Tool' (MUST)",
    "referenceUrl": "https://www.bapen.org.uk/screening-and-must/must/",
    "steps": [
      {
        "q": "What is his MUST score?",
        "opts": [
          "0",
          "1",
          "2",
          "3"
        ],
        "correct": 3,
        "why": "BMI below 18.5 scores 2. Unplanned weight loss of 5-10% in 3-6 months scores 1. No acute disease effect (he is expected to keep eating) scores 0. Total = 3."
      },
      {
        "q": "What risk category does this fall into, and what is the broad management?",
        "opts": [
          "Low risk: routine care and repeat screening weekly",
          "Medium risk: observe and document intake for 3 days",
          "High risk: treat, e.g. refer to dietitian/nutrition support team, improve and increase nutritional intake, monitor and review care plan weekly",
          "High risk: start parenteral nutrition immediately"
        ],
        "correct": 2,
        "why": "A MUST score of 2 or more is high risk. Management is to treat, not just observe. Artificial nutrition support is not automatic and depends on assessment of the gut and clinical picture."
      }
    ]
  },
  {
    "id": "case-coeliac-01",
    "level": "fresh",
    "topic": "Gastroenterology",
    "title": "Amira wants to go gluten-free",
    "stem": "Amira, 24, has had bloating, diarrhoea and tiredness for months. Her GP is investigating for coeliac disease. She tells you she has already cut out gluten because she 'feels better without it' and is waiting for her blood test.",
    "reference": "NICE NG20: Coeliac disease",
    "referenceUrl": "https://www.nice.org.uk/guidance/ng20",
    "steps": [
      {
        "q": "What is the most appropriate advice about her diet before testing?",
        "opts": [
          "Continue the gluten-free diet so the test is not uncomfortable",
          "Reintroduce gluten and eat it in more than one meal every day for at least 6 weeks before testing",
          "Eat gluten only on the day before the blood test",
          "Diet does not affect coeliac testing"
        ],
        "correct": 1,
        "why": "Serology and biopsy can be falsely negative if gluten has been excluded. NICE guidance advises eating gluten in more than one meal daily for at least 6 weeks before testing. She should not self-diagnose or start a gluten-free diet before testing is complete."
      },
      {
        "q": "Which first-line blood test is typically used, alongside a check for total IgA?",
        "opts": [
          "Anti-tissue transglutaminase IgA (tTG-IgA)",
          "HbA1c",
          "C-reactive protein only",
          "Faecal calprotectin"
        ],
        "correct": 0,
        "why": "tTG-IgA is the usual first-line serological test. Total IgA is checked because IgA deficiency can cause false negatives."
      }
    ]
  },
  {
    "id": "case-renal-01",
    "level": "placement",
    "topic": "Renal",
    "title": "Mrs Patel, CKD stage 4",
    "stem": "Mrs Patel, 69, has CKD stage 4 and is on ramipril. At her clinic visit her serum potassium is 6.1 mmol/L (previously 5.0). She mentions she switched to LoSalt six weeks ago 'to protect her blood pressure'. She is otherwise well and has no symptoms.",
    "reference": "UK Kidney Association: Treatment of acute hyperkalaemia in adults",
    "referenceUrl": "",
    "steps": [
      {
        "q": "What is the most important first action?",
        "opts": [
          "Give detailed low-potassium diet advice and review in 3 months",
          "Escalate to the medical team/follow local hyperkalaemia policy the same day, as this needs medical assessment",
          "Tell her to stop eating fruit and vegetables",
          "Do nothing as she is asymptomatic"
        ],
        "correct": 1,
        "why": "A potassium of 6.0 or above is a significant hyperkalaemia requiring prompt medical assessment (ECG, repeat bloods, medication review). Dietary advice is part of management but is not a substitute for escalation. Follow your local policy."
      },
      {
        "q": "Which contributing factors can you identify from the history?",
        "opts": [
          "ACE inhibitor and potassium-based salt substitute",
          "Low sodium intake only",
          "Her age only",
          "None; this is unrelated to diet or drugs"
        ],
        "correct": 0,
        "why": "ACE inhibitors reduce potassium excretion, CKD reduces clearance further, and LoSalt is largely potassium chloride. Stopping the salt substitute is a key dietary change. Do not advise cutting out healthy foods unnecessarily; individualised advice is needed."
      }
    ]
  },
  {
    "id": "case-refeed-01",
    "level": "placement",
    "topic": "Nutrition support",
    "title": "Mr Hughes, refeeding risk",
    "stem": "Mr Hughes, 45, is admitted after a fall. He has a history of heavy alcohol use. His BMI is 17.8 and he has eaten very little for the past 7 days. Admission bloods are pending.",
    "reference": "NICE CG32: Nutrition support for adults",
    "referenceUrl": "https://www.nice.org.uk/guidance/cg32",
    "steps": [
      {
        "q": "Using NICE criteria, what is his refeeding risk?",
        "opts": [
          "Low risk",
          "High risk: BMI <18.5, little/no intake for >5 days and alcohol misuse (two or more criteria met)",
          "High risk only if potassium is low",
          "Cannot be assessed without a dietitian"
        ],
        "correct": 1,
        "why": "NICE CG32 defines high risk as one major criterion or two or more minor criteria. He meets three minor criteria: BMI below 18.5, little or no intake for more than 5 days, and a history of alcohol misuse."
      },
      {
        "q": "Which approach to starting nutrition is most appropriate?",
        "opts": [
          "Start full estimated requirements straight away to correct the deficit",
          "Start cautiously (e.g. max 10 kcal/kg/day, building up slowly), give thiamine and B vitamins before and during feeding, check and correct K, Phosphate and Mg, and monitor closely",
          "Withhold all nutrition until bloods normalise, however long that takes",
          "Give IV dextrose only"
        ],
        "correct": 1,
        "why": "NICE advises starting at a low energy level, increasing gradually over 4-7 days, with thiamine and vitamin B supplementation, and monitoring and correcting electrolytes. Confirm the exact rates and doses against current guidance and your local policy."
      }
    ]
  }
];
