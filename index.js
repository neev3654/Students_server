const express = require("express");

const app = express();

const port = 550;

const students = [
{
"studentName": "ABDUL HAQUE",
"University": "SUxCG 714",
"UniversityUID": "108444"
},
{
"studentName": "ADITYA KUMAR",
"University": "SUxCG 702",
"UniversityUID": "108716",
},
{
"studentName": "AMAN KUMAR",
"University": "SUxCG 702",
"UniversityUID":"108500"
},
{
"studentName": "AMRIT RAJ",
"University": "SUxCG 702",
"UniversityUID": "108587"
},
{"studentName": "NEEV PATEL",
"University": "SUxCG 702",
"UniversityUID": "107359"
}
]
app.get("/", (req, res) => {
  res.send("Express server is running");
});


app.get("/students", (req, res) => {
  res.status(200).json(students);
});

app.get("/students/:gr_number", (req, res) => {
  const grNum = req.params.gr_number;
  const student = students.find(u => u.UniversityUID === grNum);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});

app.listen(port, () => {
  console.log("Server started on port ",port);
});