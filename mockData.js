export const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad'];
export const CATEGORIES = ['Healthcare', 'Finance', 'Retail', 'Technology', 'Education', 'FMCG', 'Automobile', 'Real Estate'];
export const REFERRAL_STAGES = ['Lead', 'Fit', 'Completion'];

const names = [
  'Priya Sharma', 'Rahul Mehta', 'Anjali Singh', 'Rohan Verma', 'Sneha Iyer',
  'Kiran Patel', 'Nisha Reddy', 'Arjun Nair', 'Pooja Gupta', 'Vikram Joshi',
  'Deepa Pillai', 'Sanjay Kumar', 'Meera Rao', 'Aditya Bose', 'Kavita Malhotra',
  'Ravi Tiwari', 'Swati Desai', 'Nikhil Saxena', 'Lakshmi Menon', 'Amit Choudhary',
  'Sonali Kaur', 'Rajesh Yadav', 'Neha Banerjee', 'Suresh Agarwal', 'Divya Nambiar',
  'Manish Shah', 'Anita Dubey', 'Varun Sinha', 'Rekha Pandey', 'Gaurav Kapoor',
  'Tanvi Bhatt', 'Ashish Mishra', 'Pallavi Shukla', 'Deepak Kulkarni', 'Ritu Srivastava',
  'Aman Tripathi', 'Shweta Ghosh', 'Kartik Jain', 'Nidhi Thakur', 'Prasad Naik',
  'Smita Bhosale', 'Tarun Rastogi', 'Geeta Pillai', 'Yash Deshpande', 'Chitra Iyer',
  'Mohit Chatterjee', 'Jyoti Saxena', 'Rajan Hegde', 'Alka Varma', 'Sumit Patil',
];

const allIds = names.map((_, i) => `CP${String(i + 1001).padStart(5, '0')}`);

function pastDate(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

function makeReferrals(refIdx, count) {
  return Array.from({ length: count }, (_, k) => {
    const targetIdx = (refIdx + k + 7) % names.length;
    const stage = REFERRAL_STAGES[(refIdx + k) % 3];
    return {
      id: `REF-${refIdx}-${k}`,
      referredId: allIds[targetIdx],
      referredName: names[targetIdx],
      stage,
      status: stage === 'Completion' ? 'Approved' : 'Pending',
      date: pastDate((refIdx + k) * 3 + 1),
      bonusAmount: stage === 'Completion' ? 250 : 0,
      surveyId: `SRV${String((refIdx % 4) + 101).padStart(4, '0')}`,
    };
  });
}

const statuses = ['Active', 'Inactive', 'Cooloff'];

export const panelData = names.map((name, i) => {
  const refCount = i % 4; // 0–3
  const successCount = Math.floor(refCount / 2);
  const statusKey = i % 3 === 0 && i > 0 ? 2 : i % 7 === 0 ? 1 : 0;
  const status = statuses[statusKey];

  return {
    id: allIds[i],
    name,
    phone: `+91 ${String(98000000 + i * 1234567 % 99999999).padStart(10, '9').slice(0, 5)} ${String(i * 98765 % 99999).padStart(5, '0')}`,
    city: CITIES[(i * 3 + 7) % CITIES.length],
    category: CATEGORIES[(i * 5 + 2) % CATEGORIES.length],
    status,
    joinDate: pastDate(i * 12 + 30),
    lastActive: pastDate(i % 10),
    cooloffUntil: status === 'Cooloff' ? pastDate(-(i * 5 + 10)) : null,
    totalReferrals: refCount,
    successfulReferrals: successCount,
    totalEarnings: successCount * 250,
    notes: '',
    referrals: makeReferrals(i, refCount),
  };
});
