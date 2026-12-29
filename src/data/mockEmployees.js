const quality = (accurate, pressure, issues, timely, details) => ({
  accurate: { rating: accurate },
  pressure: { rating: pressure },
  issues: { rating: issues },
  timely: { rating: timely },
  details: { rating: details }
});

const payFrequencies = ["weekly", "biweekly", "monthly"];
const benefitSets = [
  ["health_insurance", "retirement", "paid_time_off"],
  ["health_insurance", "retirement"],
  ["health_insurance", "paid_time_off"],
  ["retirement", "paid_time_off"],
  ["health_insurance"],
  ["retirement"],
  ["paid_time_off"]
];

function benefitPlan(type, currency, index) {
  if (type === "health_insurance") {
    return {
      plan_name: currency === "USD" ? "Acme Medical PPO" : "Private Medical",
      coverage_detail: index % 3 === 0 ? "Employee and family" : "Employee"
    };
  }
  if (type === "retirement") {
    return {
      plan_name: currency === "USD" ? "Acme 401(k)" : "Workplace Pension",
      coverage_detail: currency === "USD" ? "6% employer match" : "5% employee contribution"
    };
  }
  return {
    plan_name: currency === "USD" ? "Standard PTO" : "Annual Leave",
    coverage_detail: index % 2 === 0 ? "25 days" : "20 days"
  };
}

function benefitsFor(index, currency) {
  return benefitSets[index % benefitSets.length].map((benefit_type) => ({
    benefit_type,
    ...benefitPlan(benefit_type, currency, index),
    status: index % 11 === 0 ? "waived" : "enrolled"
  }));
}

function payroll(prefix, amount, currency, benefits, frequency = "monthly") {
  const periods = frequency === "weekly" ? 52 : frequency === "biweekly" ? 26 : 12;
  const installment = Math.round((amount / periods) * 100) / 100;
  return {
    salary: { amount, currency, pay_frequency: frequency },
    payments: ["2026-07-31", "2026-08-31", "2026-09-30"].map((pay_date, index) => ({
      id: `${prefix}-pay-${index + 1}`,
      pay_date,
      amount: installment
    })),
    benefits: benefits.map((benefit, index) => ({
      id: `${prefix}-benefit-${index + 1}`,
      status: "enrolled",
      ...benefit
    }))
  };
}

const seedEmployees = [
  {
    id: "emp-1002",
    first_name: "Emma",
    last_name: "Thompson",
    sex: "Female",
    date_of_birth: "1990-04-12",
    employee_id: "EMP-1002",
    start_date: "2022-01-15",
    job_title: "marketing_manager",
    department: "marketing",
    work_email: "emma.thompson@acme.com",
    phone_number: "4155550147",
    "address-line-1": "456 Market St",
    "town-city": "San Francisco",
    county: "CA",
    postcode: "SF941CA",
    country: "United States",
    emergency_contact_full_name: "Robert Thompson",
    emergency_contact_phone_number: "4155550190",
    emergency_contact_relationship: "parent",
    reviews: [
      {
        id: "review-1",
        review_date: "2024-03-15",
        reviewer: "sarah_chen",
        rating: 4,
        quality: quality(4, 4, 4, 4, 5),
        strengths: "Leadership, collaboration",
        areas_for_improvement: "",
        next_steps: "Take on more strategic projects"
      },
      {
        id: "review-2",
        review_date: "2023-03-10",
        reviewer: "david_kim",
        rating: 5,
        quality: quality(5, 5, 5, 5, 5),
        strengths: "Strong execution",
        areas_for_improvement: "",
        next_steps: "Mentor junior team members"
      },
      {
        id: "review-3",
        review_date: "2022-03-08",
        reviewer: "lisa_wang",
        rating: 4,
        quality: quality(4, 4, 3, 4, 4),
        strengths: "Quick learner",
        areas_for_improvement: "",
        next_steps: "Grow domain expertise"
      }
    ],
    leaveRequests: [
      {
        id: "leave-1",
        leave_type: "annual_leave",
        start_date: "2024-06-10",
        end_date: "2024-06-14",
        status: "approved"
      },
      {
        id: "leave-2",
        leave_type: "sick_leave",
        start_date: "2024-02-05",
        end_date: "2024-02-06",
        status: "approved"
      }
    ],
    ...payroll("emma", 128000, "USD", [
      { benefit_type: "health_insurance", plan_name: "Acme Medical PPO", coverage_detail: "Employee and family" },
      { benefit_type: "retirement", plan_name: "Acme 401(k)", coverage_detail: "6% employer match" },
      { benefit_type: "paid_time_off", plan_name: "Standard PTO", coverage_detail: "20 days" }
    ])
  },
  {
    id: "emp-1044",
    first_name: "Daniel",
    last_name: "Okonkwo",
    sex: "Male",
    date_of_birth: "1988-11-02",
    employee_id: "EMP-1044",
    start_date: "2019-06-03",
    job_title: "software_engineer",
    department: "engineering",
    work_email: "daniel.okonkwo@acme.com",
    phone_number: "02079460111",
    "address-line-1": "18 Bishopsgate",
    "town-city": "London",
    county: "Greater London",
    postcode: "AB123CD",
    country: "United Kingdom",
    emergency_contact_full_name: "Ada Okonkwo",
    emergency_contact_phone_number: "02079460112",
    emergency_contact_relationship: "spouse-partner",
    reviews: [
      {
        id: "daniel-review-1",
        review_date: "2025-06-02",
        reviewer: "david_kim",
        rating: 5,
        quality: quality(5, 4, 5, 5, 4),
        strengths: "System design, mentoring",
        areas_for_improvement: "Written status updates",
        next_steps: "Own the payments platform redesign"
      },
      {
        id: "daniel-review-2",
        review_date: "2024-06-04",
        reviewer: "lisa_wang",
        rating: 4,
        quality: quality(4, 4, 4, 5, 4),
        strengths: "Reliable delivery",
        areas_for_improvement: "",
        next_steps: "Pair with new hires on the onboarding service"
      }
    ],
    leaveRequests: [
      {
        id: "daniel-leave-1",
        leave_type: "annual_leave",
        start_date: "2025-08-18",
        end_date: "2025-08-29",
        status: "approved"
      },
      {
        id: "daniel-leave-2",
        leave_type: "sick_leave",
        start_date: "2025-01-09",
        end_date: "2025-01-10",
        status: "approved"
      }
    ],
    ...payroll("daniel", 86000, "GBP", [
      { benefit_type: "health_insurance", plan_name: "Private Medical", coverage_detail: "Employee" },
      { benefit_type: "retirement", plan_name: "Workplace Pension", coverage_detail: "5% employee contribution" }
    ], "biweekly")
  },
  {
    id: "emp-1108",
    first_name: "Priya",
    last_name: "Shah",
    sex: "Female",
    date_of_birth: "1995-07-21",
    employee_id: "EMP-1108",
    start_date: "2021-09-01",
    job_title: "product_manager",
    department: "product",
    work_email: "priya.shah@acme.com",
    phone_number: "01632960188",
    "address-line-1": "4 Wharf Lane",
    "town-city": "Manchester",
    county: "Greater Manchester",
    postcode: "CD214EF",
    country: "United Kingdom",
    emergency_contact_full_name: "Anika Shah",
    emergency_contact_phone_number: "01632960189",
    emergency_contact_relationship: "sibling",
    reviews: [
      {
        id: "priya-review-1",
        review_date: "2025-09-16",
        reviewer: "sarah_chen",
        rating: 5,
        quality: quality(5, 5, 4, 5, 5),
        strengths: "Roadmap clarity, stakeholder trust",
        areas_for_improvement: "Saying no to late scope",
        next_steps: "Ship the benefits self-service release"
      }
    ],
    leaveRequests: [
      {
        id: "priya-leave-1",
        leave_type: "parental_leave",
        start_date: "2025-04-01",
        end_date: "2025-06-30",
        status: "approved"
      },
      {
        id: "priya-leave-2",
        leave_type: "annual_leave",
        start_date: "2025-12-22",
        end_date: "2025-12-31",
        status: "pending"
      }
    ],
    ...payroll("priya", 98000, "GBP", [
      { benefit_type: "health_insurance", plan_name: "Private Medical", coverage_detail: "Employee and partner" },
      { benefit_type: "paid_time_off", plan_name: "Annual Leave", coverage_detail: "25 days" }
    ], "weekly")
  },
  {
    id: "emp-1077",
    first_name: "Liam",
    last_name: "Thompson",
    sex: "Male",
    date_of_birth: "1992-01-30",
    employee_id: "EMP-1077",
    start_date: "2020-04-20",
    job_title: "other",
    "job_title-Comment": "Finance Analyst",
    department: "finance",
    work_email: "liam.thompson@acme.com",
    phone_number: "01134960123",
    "address-line-1": "9 Park Row",
    "town-city": "Leeds",
    county: "West Yorkshire",
    postcode: "EF345GH",
    country: "United Kingdom",
    emergency_contact_full_name: "Nora Thompson",
    emergency_contact_phone_number: "01134960124",
    emergency_contact_relationship: "parent",
    reviews: [
      {
        id: "liam-review-1",
        review_date: "2025-02-11",
        reviewer: "lisa_wang",
        rating: 4,
        quality: quality(4, 3, 4, 4, 5),
        strengths: "Close control, audit readiness",
        areas_for_improvement: "Forecast commentary",
        next_steps: "Present the quarterly pack to the leadership team"
      }
    ],
    leaveRequests: [
      {
        id: "liam-leave-1",
        leave_type: "unpaid_leave",
        start_date: "2025-05-12",
        end_date: "2025-05-16",
        status: "declined"
      },
      {
        id: "liam-leave-2",
        leave_type: "annual_leave",
        start_date: "2025-10-06",
        end_date: "2025-10-10",
        status: "approved"
      }
    ],
    ...payroll("liam", 72000, "GBP", [
      { benefit_type: "retirement", plan_name: "Workplace Pension", coverage_detail: "5% employee contribution" }
    ], "monthly")
  }
];

const moreRoster = [
  ["1110", "Sofia", "Alvarez", "1993-05-14", "2018-02-12", "software_engineer", "", "engineering", "4155551001", "120 Folsom St", "San Francisco", "CA", "SF941CA", "United States", "USD", 142000],
  ["1111", "Noah", "Bennett", "1986-09-03", "2016-11-01", "software_engineer", "", "engineering", "4155551002", "88 King St", "San Francisco", "CA", "CA941US", "United States", "USD", 156000],
  ["1112", "Aisha", "Rahman", "1994-12-19", "2023-01-09", "product_manager", "", "product", "4155551003", "15 Mission St", "San Francisco", "CA", "US941CA", "United States", "USD", 131000],
  ["1113", "Hannah", "Brooks", "1991-03-28", "2020-07-06", "marketing_manager", "", "marketing", "4155551004", "640 Market St", "San Francisco", "CA", "MK640US", "United States", "USD", 118000],
  ["1114", "Owen", "Clarke", "1989-08-17", "2017-04-24", "other", "Finance Partner", "finance", "4155551005", "200 California St", "San Francisco", "CA", "FN200US", "United States", "USD", 125000],
  ["1115", "Mei", "Chen", "1996-02-08", "2024-03-04", "software_engineer", "", "engineering", "02079461015", "22 Cheapside", "London", "Greater London", "LN221GB", "United Kingdom", "GBP", 79000],
  ["1116", "Jack", "Murray", "1987-06-25", "2015-09-14", "software_engineer", "", "engineering", "02079461016", "7 Fenchurch St", "London", "Greater London", "LN716GB", "United Kingdom", "GBP", 104000],
  ["1117", "Amelia", "Wright", "1992-10-11", "2021-05-17", "product_manager", "", "product", "02079461017", "3 Canary Wharf", "London", "Greater London", "LN317GB", "United Kingdom", "GBP", 96000],
  ["1118", "Grace", "Patel", "1990-01-22", "2019-08-05", "marketing_manager", "", "marketing", "02079461018", "41 Oxford St", "London", "Greater London", "LN418GB", "United Kingdom", "GBP", 88000],
  ["1119", "Henry", "Cole", "1985-04-30", "2014-01-13", "other", "Payroll Lead", "finance", "02079461019", "12 Lombard St", "London", "Greater London", "FN121GB", "United Kingdom", "GBP", 91000],
  ["1120", "Chloe", "Nguyen", "1997-07-09", "2024-06-03", "software_engineer", "", "engineering", "01632961020", "28 Deansgate", "Manchester", "Greater Manchester", "MN282GB", "United Kingdom", "GBP", 68000],
  ["1121", "Ethan", "Walsh", "1993-11-16", "2022-02-21", "product_manager", "", "product", "01632961021", "6 Spinningfields", "Manchester", "Greater Manchester", "MN621GB", "United Kingdom", "GBP", 84000],
  ["1122", "Isla", "Fraser", "1991-09-27", "2020-10-12", "marketing_manager", "", "marketing", "01632961022", "19 King St", "Manchester", "Greater Manchester", "MN192GB", "United Kingdom", "GBP", 76000],
  ["1123", "Leo", "Hughes", "1988-12-05", "2018-06-18", "other", "FP&A Analyst", "finance", "01632961023", "2 St Peter Sq", "Manchester", "Greater Manchester", "FN223GB", "United Kingdom", "GBP", 73000],
  ["1124", "Maya", "Ibrahim", "1995-03-02", "2023-09-11", "software_engineer", "", "engineering", "01134961024", "14 The Headrow", "Leeds", "West Yorkshire", "LD142GB", "United Kingdom", "GBP", 71000],
  ["1125", "Ruby", "Edwards", "1994-08-23", "2022-11-07", "product_manager", "", "product", "01134961025", "8 Park Square", "Leeds", "West Yorkshire", "LD825GB", "United Kingdom", "GBP", 82000],
  ["1126", "Oscar", "Reed", "1986-05-19", "2016-03-28", "marketing_manager", "", "marketing", "01134961026", "31 Briggate", "Leeds", "West Yorkshire", "LD312GB", "United Kingdom", "GBP", 77000],
  ["1127", "Freya", "Bennett", "1998-01-14", "2025-01-06", "software_engineer", "", "engineering", "4155551027", "501 Howard St", "San Francisco", "CA", "SF501US", "United States", "USD", 128000],
  ["1128", "Jonas", "Keller", "1984-07-07", "2013-05-20", "other", "Controller", "finance", "4155551028", "77 Beale St", "San Francisco", "CA", "FN077US", "United States", "USD", 149000],
  ["1129", "Nina", "Kowalski", "1992-02-26", "2021-04-19", "product_manager", "", "product", "4155551029", "250 Brannan St", "San Francisco", "CA", "PR250US", "United States", "USD", 136000],
  ["1130", "Samir", "Desai", "1989-10-08", "2019-12-02", "software_engineer", "", "engineering", "02079461030", "55 Bishopsgate", "London", "Greater London", "LN553GB", "United Kingdom", "GBP", 99000],
  ["1131", "Elena", "Vasquez", "1996-06-15", "2024-08-26", "marketing_manager", "", "marketing", "02079461031", "9 Soho Sq", "London", "Greater London", "LN931GB", "United Kingdom", "GBP", 74000],
  ["1132", "Thomas", "Green", "1983-03-11", "2012-09-10", "other", "Benefits Specialist", "finance", "02079461032", "4 Threadneedle", "London", "Greater London", "FN432GB", "United Kingdom", "GBP", 87000],
  ["1133", "Yara", "Hassan", "1994-04-04", "2023-07-31", "software_engineer", "", "engineering", "01632961033", "11 Quay St", "Manchester", "Greater Manchester", "MN113GB", "United Kingdom", "GBP", 75000],
  ["1134", "Lucas", "Meyer", "1990-12-29", "2020-01-27", "product_manager", "", "product", "01134961034", "17 East Parade", "Leeds", "West Yorkshire", "LD173GB", "United Kingdom", "GBP", 90000],
  ["1135", "Clara", "Dupont", "1993-09-09", "2022-05-16", "marketing_manager", "", "marketing", "4155551035", "333 Bush St", "San Francisco", "CA", "MK333US", "United States", "USD", 112000]
];

const relationships = ["spouse-partner", "parent", "sibling", "friend", "child", "other-family-member"];
const reviewers = ["sarah_chen", "david_kim", "lisa_wang"];
const leaveTypes = ["annual_leave", "sick_leave", "unpaid_leave", "parental_leave"];
const leaveStatuses = ["approved", "pending", "declined"];

function nextPhone(phone) {
  const next = String(Number(phone) + 1);
  return phone.startsWith("0") ? next.padStart(phone.length, "0") : next;
}

const moreEmployees = moreRoster.map((row, index) => {
  const [num, first, last, dob, start, title, titleComment, department, phone, street, city, county, postcode, country, currency, salary] = row;
  const id = `emp-${num}`;
  const rating = 3 + (index % 3);
  const earlier = Math.max(3, rating - 1);
  const contact = relationships[index % relationships.length];
  const benefits = benefitsFor(index + 1, currency);
  return {
    id,
    first_name: first,
    last_name: last,
    sex: ["Noah", "Owen", "Jack", "Henry", "Ethan", "Leo", "Oscar", "Jonas", "Samir", "Thomas", "Lucas"].includes(first) ? "Male" : "Female",
    date_of_birth: dob,
    employee_id: `EMP-${num}`,
    start_date: start,
    job_title: title,
    ...(titleComment ? { "job_title-Comment": titleComment } : {}),
    department,
    work_email: `${first}.${last}@acme.com`.toLowerCase(),
    phone_number: phone,
    "address-line-1": street,
    "town-city": city,
    county,
    postcode,
    country,
    emergency_contact_full_name: `Alex ${last}`,
    emergency_contact_phone_number: nextPhone(phone),
    emergency_contact_relationship: contact,
    reviews: [
      {
        id: `${id}-review-1`,
        review_date: "2025-03-20",
        reviewer: reviewers[index % reviewers.length],
        rating,
        quality: quality(rating, rating, earlier, rating, rating),
        strengths: "Delivery and teamwork",
        areas_for_improvement: index % 2 === 0 ? "Documentation" : "",
        next_steps: "Take the next scope in this team"
      },
      {
        id: `${id}-review-2`,
        review_date: "2024-03-20",
        reviewer: reviewers[(index + 1) % reviewers.length],
        rating: earlier,
        quality: quality(earlier, earlier, earlier, rating, earlier),
        strengths: "Steady execution",
        areas_for_improvement: "",
        next_steps: "Mentor a newer teammate"
      }
    ],
    leaveRequests: [
      {
        id: `${id}-leave-1`,
        leave_type: leaveTypes[index % leaveTypes.length],
        start_date: "2025-07-14",
        end_date: "2025-07-18",
        status: leaveStatuses[index % leaveStatuses.length]
      },
      {
        id: `${id}-leave-2`,
        leave_type: "sick_leave",
        start_date: "2025-02-03",
        end_date: "2025-02-04",
        status: "approved"
      }
    ],
    ...payroll(id, salary, currency, benefits, payFrequencies[index % payFrequencies.length])
  };
});

export const mockEmployees = [...seedEmployees, ...moreEmployees];
