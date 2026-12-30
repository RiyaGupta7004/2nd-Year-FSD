const fs=require('fs');
//student information
const student={
    name:"Riya",
    age:19,
    college:"ABES Engineering college",
    branch:"CSE_DS"
};
const data=fs.readFileSync('student.json','utf8');
const students=JSON.parse(data);
//add new student
students.push(student);
//save updated records
fs.writeFileSync("student.json",JSON.stringify(students,null,2));
console.log("Student Information saved successfully");
console.log(students);