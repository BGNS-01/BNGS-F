function TotalQuantity() {
    var result = 0;
    var tbodyRowCount = table.tBodies[0].rows.length + 1;
    for (var i = 1; i < tbodyRowCount; i++) {
        result += +document.getElementById(`Quantity${i}`).value
    }
    document.getElementById('Total').innerHTML = result
    if (result > +document.getElementById('GroupOcupational').innerHTML) {
        document.getElementById('Total').innerHTML = 0
        swal({
            title: "El total debe ser igual a " + document.getElementById('GroupOcupational').innerHTML,
            icon: "warning",
            timer: 3000
        });
    }
}

function TotalCalif() {
    var result = 0;
    var tbodyRowCount = table.tBodies[0].rows.length + 1;
    for (var i = 1; i < tbodyRowCount; i++) {
        result += +document.getElementById(`Calification${i}`).value
    }
    document.getElementById('CalificationTotal').innerHTML = result
    if (result > +document.getElementById('GroupOcupational').innerHTML) {
        document.getElementById('CalificationTotal').innerHTML = 0
        swal({
            title: "El total debe ser igual  o menor " + document.getElementById('GroupOcupational').innerHTML,
            icon: "warning",
            timer: 3000
        });
    }
}

function save() {
    var tbodyRowCount = table.tBodies[0].rows.length + 1;
    if (document.getElementById('Year').value == "")
        swal({
            title: "Debe completar el Campo Año para continuar",
            icon: "warning",
        });
    if (+document.getElementById('Total').innerHTML > +document.getElementById('GroupOcupational').innerHTML || +document.getElementById('Total').innerHTML < +document.getElementById('GroupOcupational').innerHTML)
        swal({
            title: "El total debe ser igual a " + document.getElementById('GroupOcupational').innerHTML,
            icon: "warning",
            timer: 3000
        });

    else
        for (var i = 1; i < tbodyRowCount; i++) {
            axios.post(`${url}/Evaluation/Post`, {
                No: +document.getElementById(`No${i}`).innerHTML,
                Goal: document.getElementById(`Goal${i}`).value,
                Quantity: +document.getElementById(`Quantity${i}`).value,
                Total: +document.getElementById(`Total`).innerHTML,
                Evidence: document.getElementById(`Evidence${i}`).value,
                Calification: +document.getElementById(`Calification${i}`).value,
                Observation: document.getElementById(`Observations${i}`).value,
                Year: +document.getElementById(`Year`).value,
                Em_EmployedID: +Employed,
                EmployedID: +Employed,
                Dr_EmployedID: +Dr_EmployedID,
                User: localStorage.getItem('User')
            }).then(function (response) {
                waiting()

                if (i == tbodyRowCount) {

                    swal({
                        title: "Acuerdo de Desempeño Guardado",
                        icon: "success",
                        timer: 3000
                    });
                    window.location.replace(`./EvDependency.html`)
                }

            })
        }
}

function addGoal() {
    ValueID.push(0)
    var table = document.getElementById("table");
    var tbodyRowCount = table.tBodies[0].rows.length + 1;

    var tbody = document.getElementById('tbody')
    var OtherTr = document.createElement('tr')
    var th = document.createElement('th')
    th.id = `No${tbodyRowCount}`
    th.innerHTML = tbodyRowCount
    var tdGoal = document.createElement('td')
    var Goal = document.createElement('textarea')
    Goal.id = `Goal${tbodyRowCount}`
    var tdQuantity = document.createElement('td')
    var spanQuantity = document.createElement('span')
    spanQuantity.className = `badge`
    var Quantity = document.createElement('input')
    Quantity.id = `Quantity${tbodyRowCount}`
    Quantity.setAttribute("type", "number")
    Quantity.onkeyup = function () { TotalQuantity() }
    Quantity.onkeypress = function () { TotalQuantity() }
    var tdEvidence = document.createElement('td')
    var Evidence = document.createElement('textarea')
    Evidence.id = `Evidence${tbodyRowCount}`
    var tdCalification = document.createElement('td')
    var spanCalification = document.createElement('span')
    spanCalification.className = `badge`
    var Calification = document.createElement('input')
    Calification.id = `Calification${tbodyRowCount}`
    Calification.setAttribute("type", "number")
    Calification.onkeyup = function () { TotalCalif() }
    Calification.onkeypress = function () { TotalCalif() }
    var tdObservations = document.createElement('td')
    var Observations = document.createElement('textarea')
    Observations.id = `Observations${tbodyRowCount}`

    OtherTr.appendChild(th)
    OtherTr.appendChild(tdGoal)
    tdGoal.appendChild(Goal)

    OtherTr.appendChild(tdQuantity)
    tdQuantity.appendChild(spanQuantity)
    spanQuantity.appendChild(Quantity)

    OtherTr.appendChild(tdEvidence)
    tdEvidence.appendChild(Evidence)

    OtherTr.appendChild(tdCalification)
    tdCalification.appendChild(spanCalification)
    spanCalification.appendChild(Calification)

    OtherTr.appendChild(tdObservations)
    tdObservations.appendChild(Observations)
    tbody.appendChild(OtherTr)

}

function send() {
    var tbodyRowCount = table.tBodies[0].rows.length + 1;
    if (document.getElementById('Year').value == "")
        swal({
            title: "Debe completar el Campo Año para continuar",
            icon: "warning",
        });
    if (+document.getElementById('Total').innerHTML > +document.getElementById('GroupOcupational').innerHTML || +document.getElementById('Total').innerHTML < +document.getElementById('GroupOcupational').innerHTML)
        swal({
            title: "El total debe ser igual a " + document.getElementById('GroupOcupational').innerHTML,
            icon: "warning",
            timer: 3000
        });
    else
        for (var i = 1; i < tbodyRowCount; i++) {
            axios.put(`${url}/Evaluation/Send/${ValueID[i]}`, {
                ID: +ValueID[i],
                No: +document.getElementById(`No${i}`).innerHTML,
                Goal: document.getElementById(`Goal${i}`).value,
                Quantity: +document.getElementById(`Quantity${i}`).value,
                Total: +document.getElementById(`Total`).innerHTML,
                Evidence: document.getElementById(`Evidence${i}`).value,
                Calification: +document.getElementById(`Calification${i}`).value,
                Observation: document.getElementById(`Observations${i}`).value,
                Year: +document.getElementById(`Year`).value,
                Em_EmployedID: +Employed,
                EmployedID: +Employed,
                Dr_EmployedID: +Dr_EmployedID,
                User: localStorage.getItem('User')
            }).then(function (response) {
                waiting()

                if (i == tbodyRowCount) {

                    swal({
                        title: "Acuerdo de Desempeño Guardado",
                        icon: "success",
                        timer: 3000
                    });
                    window.location.replace(`./EvDependency.html`)
                }

            })


        }
}

function format(table) {

    return (
        `<div class="table-responsive">
        <table id="${table}" class="table table-striped table-bordered" style="width: 100%;">
            <thead>
                <tr>
                    <th class=" pl-1">
                    </th>
                    <th>Nombre</th>

                    <th>Cargo</th>
                    <th class=" pl-5">Tipo
                    </th>
                    <th class=" pl-5">Fecha
                    </th>
                    <th>Estatus</th>
                </tr>
            </thead>
            <tbody id="tbody">
            </tbody>
        </table>
    </div>`

    );

}

function pdf(data) {
    if (data.status == 'Sin Datos')
        swal({
            title: "No se ha generado",
            icon: "warning",
        });
    else
        axios.get(`${url}/Evaluation/GetByID/${data.employedID}/${data.year}`, {
            responseType: 'json'
        })
            .then(function (res) {
                var photo = uniquePhoto(document.getElementById("photo"))
                var dataEv = res.data
                axios.get(`${url}/Employed/GetId/${data.employedID}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        var data = res.data
                        document.getElementById('NameE').innerHTML = `NOMBRE: ${data.name}`
                        document.getElementById('PositionE').innerHTML = `CARGO ACTUAL: ${data.position}`
                        document.getElementById('DepartamentE').innerHTML = `UNIDAD ORGANIZATIVA: ${data.departament}`
                        var Group = data.group.replace('Grupo Ocupacional ', '')
                        axios.get(`${url}/Evaluation/GroupOcupational/${Group}`, {
                            responseType: 'json'
                        })
                            .then(function (res) {
                                document.getElementById('GroupE').innerHTML = `Formulario para Acuerdo de Desempeño Grupo Ocupacional ${res.data}`

                                axios.get(`${url}/Employed/GetId/${dataEv[0].dr_EmployedID}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        Dr_EmployedID = res.data.id
                                        document.getElementById('NameD').innerHTML = `NOMBRE: ${res.data.name}`
                                        document.getElementById('PositionD').innerHTML = `CARGO ACTUAL: ${res.data.position} ${res.data.departament}`
                                        document.getElementById("body").innerHTML = ''
                                        result = 0
                                        for (i = 0; i < dataEv.length; i++) {
                                            result += dataEv[i].calification
                                            var rows = "";
                                            rows += "<td>" + dataEv[i].no +
                                                "</td><td>" + dataEv[i].goal +
                                                "</td><td>" + dataEv[i].quantity +
                                                "</td><td>" + dataEv[i].evidence +
                                                "</td><td>" + dataEv[i].calification +
                                                "</td><td>" + dataEv[i].observation +
                                                "</td>";

                                            var tbody = document.getElementById("body");
                                            var tr = document.createElement("tr");
                                            tr.innerHTML = rows;
                                            tbody.appendChild(tr)
                                            document.getElementById("TotalGoal").innerHTML = dataEv[i].total
                                            document.getElementById("TotalCalification").innerHTML = result
                                            document.getElementById("GroupCount").innerHTML = `Valor del Componente LOGRO DE METAS: ${dataEv[i].total} puntos`
                                            document.getElementById("YearE").innerHTML = `PERIODO A EVALUAR: ${dataEv[i].year}`
                                        }
                                        var doc = new jsPDF('l', 'pt', 'a4');
                                        doc.addImage(photo, 'PNG', 700, 8, 70, 55);
                                        doc.autoTable({
                                            html: '#tableTitle',
                                            theme: 'plain',
                                            startY: 10,
                                            margin: { left: 20 },
                                            styles: {
                                                lineWidth: 0.2,
                                                font: "Arial",
                                                fontSize: 9.5,
                                                lineColor: '#FFFFFF',
                                                halign: 'center',

                                            },
                                            headStyles: {
                                                fontStyle: 'bold',
                                            },


                                        })
                                        let finalY = doc.lastAutoTable.finalY + 0.2; // The y position on the page
                                        doc.autoTable({
                                            html: '#tableDetails',
                                            theme: 'plain',
                                            startY: finalY,
                                            margin: { left: 20 },
                                            styles: {
                                                lineWidth: 0.2,
                                                font: "Arial",
                                                fontSize: 7,
                                                lineColor: '#FFFFFF',

                                            },
                                            headStyles: {
                                                fontStyle: 'bold',
                                            },

                                        })
                                        let finalY2 = doc.lastAutoTable.finalY + 0.2; // The y position on the page
                                        doc.autoTable({
                                            html: '#tableEvaluacion',
                                            theme: 'plain',
                                            startY: finalY2,
                                            margin: { left: 20 },
                                            styles: {
                                                lineWidth: 0.2,
                                                font: "Arial",
                                                fontSize: 7,
                                                lineColor: '#FFFFFF',

                                            },
                                            headStyles: {
                                                lineWidth: 1.3,
                                                fontStyle: 'bold',
                                                halign: 'center',
                                            },
                                            columnStyles: {
                                                0: {
                                                    cellWidth: 30,
                                                    fontStyle: 'bold',
                                                    halign: 'center',
                                                },
                                                1: {
                                                    cellWidth: 275,
                                                },
                                                2: {
                                                    cellWidth: 60,
                                                    halign: 'center',
                                                },
                                                3: {
                                                    cellWidth: 200,
                                                },
                                                4: {
                                                    cellWidth: 60,
                                                    halign: 'center',
                                                },
                                            },


                                        })

                                        let final3 = doc.lastAutoTable.finalY + 0.2; // The y position on the page
                                        doc.autoTable({
                                            html: '#last',
                                            theme: 'plain',
                                            startY: final3,
                                            margin: { left: 20 },
                                            styles: {
                                                lineWidth: 0.2,
                                                fontSize: 7,
                                                font: "Arial",
                                                lineColor: '#FFFFFF',
                                                fontStyle: 'bold',
                                            },
                                            columnStyles: {
                                                0: {
                                                    cellWidth: 30,
                                                },
                                                1: {
                                                    cellWidth: 275,
                                                    fontStyle: 'bold',
                                                    halign: 'right',
                                                },
                                                2: {
                                                    cellWidth: 60,
                                                    fontStyle: 'bold',
                                                    halign: 'center',
                                                },
                                                3: {
                                                    cellWidth: 200,
                                                },
                                                4: {
                                                    cellWidth: 60,
                                                    fontStyle: 'bold',
                                                    halign: 'center',
                                                },
                                            },


                                        })
                                        window.open(doc.output('bloburl'))
                                    })
                            })
                    })

            })
}

function designAlert(data) {
    if (data.status == 'Sin Datos')
        window.location.replace(`./CreateE.html?${data.employedID}`)
    if (data.status == 'Pendiente' || data.status == 'Recibido')
        window.location.replace(`./UpdateE.html?${data.employedID}-${data.year}`)
    if (data.status == 'Enviado')
        swal({
            title: "Remitido al Departamento Correspondiente",
            icon: "warning",
        });
    if (data.status == 'Completado')
        swal({
            title: "Proceso Completado Satisfactoriamente",
            icon: "warning",
        });
}

$('#deleteG').on("click", function(){
    axios.delete(`${url}/Evaluation/Delete/${ValueID.pop()}`, {
    }).then(function (response) {
        $('#tbody tr:last').remove();
        TotalCalif()
        TotalQuantity()
    })
});
