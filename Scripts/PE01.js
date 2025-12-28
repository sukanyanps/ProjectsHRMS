document.addEventListener("DOMContentLoaded", function () {

    const data = [
        {
            year: 2568,
            round: 1,
            formStart: "24/01/2568",
            formEnd: "06/02/2568",
            evalStart: "24/01/2568",
            evalEnd: "06/02/2568"
        },
        {
            year: 2568,
            round: 2,
            formStart: "19/06/2568",
            formEnd: "24/07/2568",
            evalStart: "19/06/2568",
            evalEnd: "24/07/2568"
        }
    ];

    const tbody = document.getElementById("tableBody");

    data.forEach(item => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td class="text-primary">${item.year}</td>
            <td>${item.round}</td>
            <td>${item.formStart} - ${item.formEnd}</td>
            <td>${item.evalStart} - ${item.evalEnd}</td>
            <td>
                <button class="btn btn-outline-danger btn-sm">🗑</button>
            </td>
        `;

        tbody.appendChild(tr);
    });

});
