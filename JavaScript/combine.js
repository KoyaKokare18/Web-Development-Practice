const personalDetails = {
    name: "Tanu",
    age:22
};


const professionalDeatails = {
    role: " Software FrontEnd Developer",
    institute: "MIT"
};

const profile = {
    ...personalDetails,
    ...professionalDeatails,
    country: "India"
};

console.log(profile);