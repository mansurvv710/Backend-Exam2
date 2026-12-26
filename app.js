const express = require("express");
const dotenv = require("dotenv");
const { sequelize } = require("./model")
const facultyRoutes = require("./routes/facultyRoute")
const departmentRoutes = require("./routes/departmentRoute")
const programRoutes = require("./routes/programRoute")
const groupRoutes = require("./routes/groupRoute")
const teacherRoutes = require("./routes/teacherRoute")
const studentRoutes = require("./routes/studentRoute")
const studentProfileRoutes = require("./routes/student_profileRoute")
const parentRoutes = require("./routes/parentRoute")
const studentParentRoutes = require("./routes/student_parentRoute")
const buildingRoutes = require("./routes/buildingRoute")
const roomRoutes = require("./routes/roomRoute")
const courseRoutes = require("./routes/courseRoute")
const coursePrerequisiteRoutes = require("./routes/course_prerequisiteRoute")
const semesterRoutes = require("./routes/semesterRoute")
const courseOfferingRoutes = require("./routes/course_offeringRoute")
const enrollmentRoutes = require("./routes/enrollmentRoute")
const scheduleRoutes = require("./routes/scheduleRoute")
const lessonRoutes = require("./routes/lessonRoute")
const attendanceRoutes = require("./routes/attendanceRoute")
const assignmentRoutes = require("./routes/assignmentRoute")
const submissionRoutes = require("./routes/submissionRoute")
const examRoutes = require("./routes/examRoute")
const examResultRoutes = require("./routes/exam_resultRoute")
const scholarshipRoutes = require("./routes/scholarshipRoute")
const studentScholarshipRoutes = require("./routes/student_scholarshipRoute")
const tuitionPaymentRoutes = require("./routes/tuition_paymentRoute")
const libraryBookRoutes = require("./routes/library_bookRoute")
const bookLoanRoutes = require("./routes/book_loanRoute")
const authRoutes = require("./routes/authRoute")
const { setupSwagger } = require("./swagger/swagger")
const { getJwtSecret } = require("./config/jwt")


const cors = require("cors");
const helmet = require("helmet");
dotenv.config();

try {
    getJwtSecret();
} catch (error) {
    console.error("Server error:", error.message);
    process.exit(1);
}

const isProduction = process.env.NODE_ENV === "production";
const configuredOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
    : [];
const corsOrigin = configuredOrigins.length > 0 && !configuredOrigins.includes("*")
    ? configuredOrigins
    : "*";

if (isProduction && corsOrigin === "*") {
    console.error("Server error: CORS_ORIGIN must be set to explicit origins in production");
    process.exit(1);
}

const app = express();
app.disable("x-powered-by");

app.use(helmet(
    isProduction ? {} : {
        contentSecurityPolicy: {
            directives: {
                ...helmet.contentSecurityPolicy.getDefaultDirectives(),
                "upgrade-insecure-requests": null
            }
        }
    }
));
app.use(express.json());
app.use(
    cors({
        origin: corsOrigin,
    })
);

app.use("/api", facultyRoutes);
app.use("/api", departmentRoutes);
app.use("/api", programRoutes);
app.use("/api", groupRoutes);
app.use("/api", teacherRoutes);
app.use("/api", studentRoutes);
app.use("/api", studentProfileRoutes);
app.use("/api", parentRoutes);
app.use("/api", studentParentRoutes);
app.use("/api", buildingRoutes);
app.use("/api", roomRoutes);
app.use("/api", courseRoutes);
app.use("/api", coursePrerequisiteRoutes);
app.use("/api", semesterRoutes);
app.use("/api", courseOfferingRoutes);
app.use("/api", enrollmentRoutes);
app.use("/api", scheduleRoutes);
app.use("/api", lessonRoutes);
app.use("/api", attendanceRoutes);
app.use("/api", assignmentRoutes);
app.use("/api", submissionRoutes);
app.use("/api", examRoutes);
app.use("/api", examResultRoutes);
app.use("/api", scholarshipRoutes);
app.use("/api", studentScholarshipRoutes);
app.use("/api", tuitionPaymentRoutes);
app.use("/api", libraryBookRoutes);
app.use("/api", bookLoanRoutes);
app.use("/api", authRoutes);
setupSwagger(app);

app.use((req, res) => {
    res.status(404).send("Route not found");
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).send("Invalid JSON");
    }
    console.error(err);
    res.status(500).send("Internal server error");
});

const PORT = process.env.PORT || 3000;
const syncOptions = isProduction ? {} : { alter: true };

sequelize.sync(syncOptions).then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
}).catch((error) => {
    console.error("Server error:", error.message);
    process.exit(1);
})
