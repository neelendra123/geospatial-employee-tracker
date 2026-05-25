// A list of 50 unique names to populate our dataset
const names = [
  "Aarav Sharma", "Priya Patel", "Rahul Verma", "Anita Desai", "Vikram Singh", 
  "Neha Gupta", "Rohan Mehta", "Sanjay Kumar", "Meera Reddy", "Arjun Nair", 
  "Pooja Joshi", "Aditya Iyer", "Kavya Rao", "Karan Malhotra", "Ananya Menon", 
  "Rajesh Das", "Sunita Agarwal", "Amit Bose", "Divya Pillai", "Manoj Tiwari", 
  "Swati Jain", "Karthik Rajan", "Sneha Kapoor", "Manish Pandey", "Ritu Chauhan", 
  "Suresh Babu", "Kiran Ahuja", "Tarun Bhatia", "Nisha Saxena", "Deepak Nanda", 
  "Preeti Shenoy", "Vikas Khurana", "Shweta Luthra", "Anil Tandon", "Rekha Dalal", 
  "Vivek Oberoi", "Jyoti Basu", "Prakash Jha", "Manju Chawla", "Rohit Kadam", 
  "Shilpa Shetty", "Akash Ambani", "Sonali Bendre", "Ravi Teja", "Vandana Shiva", 
  "Ajay Dev", "Geeta Phogat", "Suraj Pancholi", "Poonam Dhillon", "Vijay Mallya"
];

// Base locations for major cities to cluster our employees
const baseLocations = [
  [28.6139, 77.2090], // Delhi
  [19.0760, 72.8777], // Mumbai
  [12.9716, 77.5946], // Bangalore
  [13.0827, 80.2707], // Chennai
  [22.5726, 88.3639], // Kolkata
  [17.3850, 78.4867], // Hyderabad
  [18.5204, 73.8567], // Pune
  [23.0225, 72.5714]  // Ahmedabad
];

const roles = [
  "Field Engineer", "Sales Representative", "Delivery Agent", 
  "Site Inspector", "Logistics Coordinator", "Maintenance Tech", "Area Manager"
];

const statuses = ["Active", "In Transit", "Offline"];

// Helper function to add a slight random offset to coordinates so markers don't overlap perfectly
const applyJitter = (coord, maxOffset = 0.08) => {
  return coord + (Math.random() - 0.5) * maxOffset;
};

// Generate exactly 50 employees
export const employeeData = names.map((name, index) => {
  // Randomly select attributes
  const role = roles[Math.floor(Math.random() * roles.length)];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  const baseCity = baseLocations[Math.floor(Math.random() * baseLocations.length)];
  
  // Calculate current location with some jitter (spread around the city)
  const currentLat = applyJitter(baseCity[0]);
  const currentLng = applyJitter(baseCity[1]);
  const location = [currentLat, currentLng];

  // Randomize zone radius between 2km and 10km
  const zone = Math.floor(Math.random() * 8000) + 2000;

  // If in transit, generate a dummy route leading up to the current location
  let route = null;
  if (status === "In Transit") {
    route = [
      [currentLat - 0.04, currentLng - 0.04], // Start point
      [currentLat - 0.02, currentLng - 0.01], // Mid point 1
      [currentLat - 0.005, currentLng + 0.01], // Mid point 2
      location // End point (current location)
    ];
  }

  // Randomize last updated time
  const timeOffset = Math.floor(Math.random() * 60) + 1;
  const timeUnit = Math.random() > 0.5 ? 'mins' : 'hours';

  return {
    id: index + 1,
    name: name,
    role: role,
    status: status,
    location: location,
    avatar: `https://i.pravatar.cc/150?u=${name.replace(/\s+/g, '')}`,
    lastUpdated: `${timeOffset} ${timeUnit} ago`,
    zone: zone,
    route: route
  };
});