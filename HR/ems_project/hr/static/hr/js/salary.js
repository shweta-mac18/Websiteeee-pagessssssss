const salaryData = [
    {
        salaryId: 201,
        employeeId: "EMP001",
        basic: 30000,
        hra: 8000,
        da: 5000,
        bonus: 0,
        deductions: 2000,
        month: "2025-01",
        status: "Pending"
    },
    {
        salaryId: 202,
        employeeId: "EMP002",
        basic: 35000,
        hra: 9000,
        da: 6000,
        bonus: 0,
        deductions: 2500,
        month: "2025-01",
        status: "Paid"
    }
];

const tableBody = document.getElementById("salaryTable");

function calculateNet(basic, hra, da, bonus, deductions) {
    return basic + hra + da + bonus - deductions;
}

function renderSalary() {
    tableBody.innerHTML = "";

    salaryData.forEach((s, index) => {
        const netSalary = calculateNet(
            s.basic, s.hra, s.da, s.bonus, s.deductions
        );

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${s.salaryId}</td>
            <td>${s.employeeId}</td>
            <td>${s.basic}</td>
            <td>${s.hra}</td>
            <td>${s.da}</td>
            <td>
                <input type="number" min="0" value="${s.bonus}"
                onchange="updateBonus(${index}, this.value)">
            </td>
            <td>${s.deductions}</td>
            <td>${netSalary}</td>
            <td>
                <input type="month" value="${s.month}">
            </td>
            <td>
                <select onchange="updateStatus(${index}, this.value)">
                    <option value="Pending" ${s.status==="Pending"?"selected":""}>Pending</option>
                    <option value="Paid" ${s.status==="Paid"?"selected":""}>Paid</option>
                </select>
            </td>
            <td>
                <button onclick="submitSalary(${index})">Save</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function updateBonus(index, value) {
    salaryData[index].bonus = Number(value);
    renderSalary();
}

function updateStatus(index, value) {
    salaryData[index].status = value;
}

function submitSalary(index) {
    const s = salaryData[index];
    alert(
        `Salary Updated\nEmployee: ${s.employeeId}\nMonth: ${s.month}\nStatus: ${s.status}`
    );
}

renderSalary();
