function Addstudent() {
    var name = studentName.value
    console.log(name);
    var mark = studentMark.value
    console.log(mark);

    if (name == '') {
        alert("Please enter the name.")
    } else if (mark >= 0 && mark <= 100) {
        console.log(mark);

    } else {
        alert('Enter a valid mark')
    }

    let grade = ''
    if (mark >= 90) {
        grade = "A"
    } else if (mark >= 80 && mark < 90) {
        grade = "B"
    } else if (mark >= 70 && mark < 80) {
        grade = "C"
    } else if (mark >= 60 && mark < 70) {

        grade = "D"
    } else {
        grade = "Fail"
    }
    console.log(grade);

    const studentDetails = {
        studentname: name,
        studentmark: mark,
        studentgrade: grade
    }
    console.log(studentDetails);

    localStorage.setItem(name, JSON.stringify(studentDetails))
}


function display() {
    var sl = 0
    for (let i of Object.keys(localStorage)) {
        sl++
        const displaytable = JSON.parse(localStorage.getItem(i))
        console.log(displaytable);
        result.innerHTML += `
                      <tr>
                            <td class="p-3 ">${sl}</td>
                            <td class="p-3 ">${displaytable.studentname}</td>
                            <td class="p-3 ">${displaytable.studentmark}</td>
                            <td class="p-3 ">${displaytable.studentgrade}</td>
                            <td class="p-3 ">
                                <button onclick="Delete(this)" type="button" class="btn btn-danger ">Delete</button>
                                <button onclick="edit(this)" type="button" class="btn btn-warning ">Edit</button>
                            </td>
                        </tr>
`

    }
}

display()

function Delete(button) {
    console.log(button);
    let tr = button.closest('tr')
    console.log(tr);
    // let student =tr.childNodes[3].textContent
let student = tr.querySelector("td").textContent;
    console.log(student);
    let Confirm = confirm('Are you sure')
    if (Confirm) {

        localStorage.removeItem(student)
        tr.remove();
          alert('Data Deleted')
    }
  




}

function edit(button) {
    console.log(button);

}


