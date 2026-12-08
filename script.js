
let enrolledCourses = JSON.parse(
    localStorage.getItem("enrolledCourses")
) || [];

function enrollCourse(courseName) {

    if (enrolledCourses.includes(courseName)) {
        alert("Already enrolled!");
        return;
    }

    enrolledCourses.push(courseName);

    localStorage.setItem(
        "enrolledCourses",
        JSON.stringify(enrolledCourses)
    );

    alert("Successfully enrolled in " + courseName);

    displayCourses();
}

function displayCourses() {

    const list = document.getElementById("enrolledList");
    const count = document.getElementById("enrolledCount");

    list.innerHTML = "";
    count.textContent = enrolledCourses.length;

    if (enrolledCourses.length === 0) {
        list.innerHTML = "<li>No courses enrolled yet.</li>";
    }

    enrolledCourses.forEach(function(course) {
        const item = document.createElement("li");
        item.textContent = "📚 " + course;
        list.appendChild(item);
    });

    document.querySelectorAll(".course-card").forEach(function(card) {

        const name = card.querySelector("h3").textContent;
        const button = card.querySelector("button");

        if (enrolledCourses.includes(name)) {
            button.textContent = "Enrolled";
            button.disabled = true;
        }
    });
}

document.getElementById("searchInput").addEventListener(
    "input",
    function() {

        const value = this.value.toLowerCase();

        document.querySelectorAll(".course-card").forEach(function(card) {

            const name = card.querySelector("h3").textContent.toLowerCase();

            card.style.display = name.includes(value) ? "block" : "none";
        });
    }
);

function showMessage(message) {
    alert(message);
}

displayCourses();
