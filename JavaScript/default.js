function createProfile(name,course = "JavaScript", country ="India") {
    return {
        name: name,
        course: course,
        country: country
    };
}

console.log(createProfile("Tanu"));
console.log(createProfile("Ravi","Python"));
console.log(createProfile("Teju","java","Pakistan"))