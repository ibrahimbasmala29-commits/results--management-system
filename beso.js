 
console.log("JavaScript is working!");
 
// ==========================================
// 1. إنشاء Class الطالب
// ==========================================
 
class Student {
 
    #name;
    #grades;
    #attendance;
 
    constructor(name, grade1, grade2, grade3, attendance) {
 
        this.name = name;
 
        this.grades = [
            grade1,
            grade2,
            grade3
        ];
 
        this.attendance = attendance;
    }
 
    // التحقق من اسم الطالب
    set name(value) {
 
        if (!value || value.trim() === "") {
            throw new Error("يرجى إدخال اسم الطالب.");
        }
 
        const words = value.trim().split(/\s+/);
 
        if (words.length < 3) {
            throw new Error("يرجى إدخال اسم الطالب ثلاثي.");
        }
 
        this.#name = value.trim();
    }
 
    get name() {
        return this.#name;
    }
 
    // التحقق من الدرجات
    set grades(gradesArray) {
 
        const validatedGrades = gradesArray.map((grade, index) => {
 
            if (grade === "" || grade === null) {
                throw new Error(
                    `يرجى إدخال درجة المادة رقم ${index + 1}.`
                );
            }
 
            const numGrade = Number(grade);
 
            if (!Number.isFinite(numGrade) ||
                numGrade < 0 ||
                numGrade > 100) {
 
                throw new Error(
                    `درجة المادة ${index + 1} يجب أن تكون بين 0 و 100.`
                );
            }
 
            return numGrade;
        });
 
        this.#grades = validatedGrades;
    }
 
    get grades() {
        return this.#grades;
    }
 
    // التحقق من نسبة الحضور
    set attendance(value) {
 
        if (value === "" || value === null) {
            throw new Error("يرجى إدخال نسبة الحضور.");
        }
 
        const numAttendance = Number(value);
 
        if (!Number.isFinite(numAttendance) ||
            numAttendance < 0 ||
            numAttendance > 100) {
 
            throw new Error(
                "نسبة الحضور يجب أن تكون بين 0 و 100."
            );
        }
 
        this.#attendance = numAttendance;
    }
 
    get attendance() {
        return this.#attendance;
    }
 
    // حساب متوسط الدرجات
    getAverage() {
 
        const sum = this.#grades.reduce(
            (acc, curr) => acc + curr, 0
        );
 
        return sum / this.#grades.length;
    }
}
 
 
// ==========================================
// 2. عناصر الصفحة
// ==========================================
 
const studentsList = [];
 
const nameInput = document.getElementById("studentName");
 
const grade1Input = document.getElementById("grade1");
 
const grade2Input = document.getElementById("grade2");
 
const grade3Input = document.getElementById("grade3");
 
const attendanceInput = document.getElementById("attendance");
 
const addStudentBtn = document.getElementById("addStudentBtn");
 
const mercyBtn = document.getElementById("mercyBtn");
 
const errorBox = document.getElementById("errorBox");
 
const studentsListBox = document.getElementById("studentsListBox");
 
const mercyReportBox = document.getElementById("mercyReportBox");
 
 
// ==========================================
// 3. عرض رسائل الخطأ
// ==========================================
 
function showError(message) {
 
    errorBox.textContent = message;
 
    errorBox.classList.remove("d-none");
}
 
 
// ==========================================
// 4. إضافة طالب جديد
// ==========================================
 
addStudentBtn.addEventListener("click", function () {
 
    errorBox.textContent = "";
 
    errorBox.classList.add("d-none");
 
    try {
 
        // إنشاء طالب جديد
        const newStudent = new Student(
 
            nameInput.value,
 
            grade1Input.value,
 
            grade2Input.value,
 
            grade3Input.value,
 
            attendanceInput.value
 
        );
 
        // إضافة الطالب إلى المصفوفة
        studentsList.push(newStudent);
 
        // حذف رسالة عدم وجود طلاب
        const emptyMsg = document.getElementById("emptyMsg");
 
        if (emptyMsg) {
            emptyMsg.remove();
        }
 
        // حساب المتوسط
        const avg = newStudent.getAverage().toFixed(2);
 
        // إنشاء عنصر جديد للطالب
        const studentItem = document.createElement("div");
 
        studentItem.className =
            "list-group-item student-item mb-2 rounded shadow-sm";
 
        // إنشاء محتوى الطالب بطريقة آمنة
        const studentInfo = document.createElement("div");
 
        const studentName = document.createElement("h6");
 
        studentName.className = "mb-2 fw-bold";
 
        studentName.textContent = newStudent.name;
 
        const studentDetails = document.createElement("small");
 
        studentDetails.className = "text-muted";
 
        studentDetails.textContent =
            `الدرجات: ${newStudent.grades.join(" - ")} | الحضور: ${newStudent.attendance}%`;
 
        const averageBadge = document.createElement("span");
 
        averageBadge.className =
            "badge bg-primary rounded-pill fs-6 mt-2";
 
        averageBadge.textContent = `المتوسط: ${avg}`;
 
        studentInfo.appendChild(studentName);
 
        studentInfo.appendChild(studentDetails);
 
        studentInfo.appendChild(document.createElement("br"));
 
        studentInfo.appendChild(averageBadge);
 
        studentItem.appendChild(studentInfo);
 
        // عرض الطالب في القائمة
        studentsListBox.appendChild(studentItem);
 
        // تفريغ الحقول بعد الإضافة
        nameInput.value = "";
 
        grade1Input.value = "";
 
        grade2Input.value = "";
 
        grade3Input.value = "";
 
        attendanceInput.value = "";
 
        // تحديث التقرير
        mercyReportBox.innerHTML = `
            <p class="text-muted text-center my-2">
                تمت إضافة الطالب بنجاح.
                اضغط على زر تفعيل لجنة الرأفة لعرض التقرير.
            </p>
        `;
 
        // التركيز على الاسم
        nameInput.focus();
 
        console.log("Student added successfully:", newStudent);
 
    }
 
    catch (error) {
 
        showError(error.message);
 
        console.error(error);
 
    }
 
});
 
 
// ==========================================
// 5. لجنة الرأفة
// Filter - Map - Reduce
// ==========================================
 
mercyBtn.addEventListener("click", function () {
 
    // إخفاء رسائل الخطأ
    errorBox.classList.add("d-none");
 
    // Filter: استخراج الطلاب متوسطهم من 40 إلى 49
    const strugglingStudents = studentsList.filter(student => {
 
        const avg = student.getAverage();
 
        return avg >= 40 && avg <= 49;
 
    });
 
    // التحقق من وجود طلاب
    if (strugglingStudents.length === 0) {
 
        mercyReportBox.innerHTML = `
            <div class="alert alert-info mb-0 text-center fw-semibold">
 
                لا يوجد طلاب متعثرون حالياً.
 
                <br>
 
                يجب أن يكون متوسط الطالب بين 40 و 49
                ليستفيد من درجات الرأفة.
 
            </div>
        `;
 
        return;
    }
 
    // Map: إضافة 5 درجات رأفة للمتوسط
    const boostedStudents = strugglingStudents.map(student => {
 
        return {
 
            name: student.name,
 
            oldAvg: student.getAverage(),
 
            newAvg: student.getAverage() + 5
 
        };
 
    });
 
    // Reduce: حساب مجموع المتوسطات الجديدة
    const totalNewAvg = boostedStudents.reduce(
 
        (sum, item) => sum + item.newAvg,
 
        0
 
    );
 
    // حساب المتوسط العام
    const generalAvgAfterMercy = (
 
        totalNewAvg / boostedStudents.length
 
    ).toFixed(2);
 
    // إنشاء قائمة بأسماء الطلاب
    const namesList = boostedStudents.map(student => {
 
        return `${student.name} (المتوسط بعد الرأفة: ${student.newAvg.toFixed(2)})`;
 
    });
 
    // عرض التقرير
    mercyReportBox.innerHTML = "";
 
    const report = document.createElement("div");
 
    report.className = "alert alert-success border-success";
 
    const heading = document.createElement("h5");
 
    heading.className = "fw-bold mb-3";
 
    heading.textContent = "ملخص قرارات لجنة الرأفة:";
 
    const count = document.createElement("p");
 
    count.textContent =
        `عدد الطلاب المستفيدين: ${boostedStudents.length} طالب/ة`;
 
    const namesHeading = document.createElement("p");
 
    namesHeading.className = "fw-bold";
 
    namesHeading.textContent = "أسماء الطلاب المستفيدين:";
 
    const namesContainer = document.createElement("ul");
 
    namesContainer.className = "mb-3";
 
    namesList.forEach(name => {
 
        const li = document.createElement("li");
 
        li.textContent = name;
 
        namesContainer.appendChild(li);
 
    });
 
    const generalAverage = document.createElement("p");
 
    generalAverage.className = "fw-bold mb-0";
 
    generalAverage.textContent =
        `المتوسط العام بعد الرأفة: ${generalAvgAfterMercy}`;
 
    report.appendChild(heading);
 
    report.appendChild(count);
 
    report.appendChild(namesHeading);
 
    report.appendChild(namesContainer);
 
    report.appendChild(generalAverage);
 
    mercyReportBox.appendChild(report);
 
    console.log("Mercy report generated successfully.");
 
});
 