switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Departament = ""
        var result = 0
        var EvaluationID = 0
        var Type = 0
        var Employed = 0
        var Year = 0
        var Dr_EmployedID = 0
        security()

        function GetAll() {
            axios.get(`${url}/DepartamentDependency/Reception/${Departament}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var table = $('#table').DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    className: 'dt-control',
                                    orderable: false,
                                    data: null,
                                    defaultContent: '',
                                },
                                {
                                    data: 'departament',
                                    render: function b(data) {
                                        return '<h6 class="mb-0 fs--1">' + data + '</h6>'
                                    }
                                },
                                {
                                    data: 'received',
                                    render: function b(data) {
                                        return '<span class="badge badge-warning">' + data + '</span>'
                                    }
                                },
                                {
                                    data: 'sending',
                                    render: function b(data) {
                                        return '<span class="badge badge-success">' + data + '</span>'
                                    }
                                },
                            ],
                            "order": [[2, "desc"]],
                            aLengthMenu: [[-1], ["Todos"]],

                            //Cambiando el Lenguaje por defecto a Español
                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_ de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                "sInfoPostFix": "",
                                "sSearch": "Buscar:",
                                "sUrl": "",
                                "sInfoThousands": ",",
                                "sLoadingRecords": "Cargando...",
                                "oPaginate": {
                                    "sFirst": "Primero",
                                    "sLast": "Último",
                                    "sNext": ">",
                                    "sPrevious": "<"
                                },
                                "oAria": {
                                    "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                }

                            }
                        })

                        $('#table tbody').on('click', 'td.dt-control', function () {
                            var action = this.id;
                            var tr = $(this).closest('tr');
                            var data = table.row($(this).parents('tr')).data();
                            var row = table.row(tr);
                            if (row.child.isShown()) {
                                // This row is already open - close it
                                row.child.hide();
                                tr.removeClass('shown');
                            } else {
                                // Open this row
                                row.child(format(`table${data.departamentID}`)).show();
                                tr.addClass('shown');
                                GetEvaluation(data.departament, `table${data.departamentID}`)
                            }

                        });


                    }
                })
                .catch(function (error) {
                    if (error.response) {
                        window.location.replace(`./EvDependency.html`)
                    }
                });

        }

        function GetEvaluation(depart, tableID) {
            axios.get(`${url}/EvaluationTracking/Reception/${depart}/${localStorage.getItem("User")}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var table = $(`#${tableID}`).DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    data: 'type',
                                    render: function b(data) {
                                        return '<div style="text-align: center"><button data-toggle="tootip" title="Generar ' + data + '" data-placement= "top" id="update" class="btn btn-primary"><i class="bi bi-file-earmark-plus-fill"></i></button><button data-toggle="tootip" data-placement= "top" id="pdf" class="btn btn-danger"><i class="bi bi-file-pdf"></i></button></div>'
                                    }
                                },
                                {
                                    data: 'name',
                                    render: function b(data) {
                                        return '<h6 class="mb-0 fs--1">' + data + '</h6>'
                                    }
                                },
                                { data: 'position' },
                                { data: 'type' },
                                { data: 'date' },
                                {
                                    data: 'status',
                                    render: function b(data) {
                                        if (data == 'Pendiente')
                                            return '<span class="badge badge-warning">' + data + '</span>'
                                        if (data == 'Recibido')
                                            return '<span class="badge badge-primary">' + data + '</span>'
                                        if (data == 'Enviado' || data == 'Completado')
                                            return '<span class="badge badge-success">' + data + '</span>'
                                        if (data == 'Sin Datos')
                                            return '<span class="badge badge-danger">' + data + '</span>'
                                    }
                                }
                            ],
                            aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],

                            //Cambiando el Lenguaje por defecto a Español
                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_ de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                "sInfoPostFix": "",
                                "sSearch": "Buscar:",
                                "sUrl": "",
                                "sInfoThousands": ",",
                                "sLoadingRecords": "Cargando...",
                                "oPaginate": {
                                    "sFirst": "Primero",
                                    "sLast": "Último",
                                    "sNext": ">",
                                    "sPrevious": "<"
                                },
                                "oAria": {
                                    "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                }

                            }
                        })

                        $('#table tbody').on('click', 'button', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();
                            if (action == 'update') {
                                if (data.status == 'Enviado') {
                                    swal({
                                        title: "Remitido al Departamento Correspondiente",
                                        icon: "warning",
                                    });
                                    e.stopPropagation()

                                }
                                if (data.status == 'Completado') {
                                    swal({
                                        title: "Proceso Completado Satisfactoriamente",
                                        icon: "warning",
                                    }); e.stopPropagation()

                                }
                                else {
                                    EvaluationID = data.evaluationID
                                    Type = data.type
                                    Employed = data.employedID
                                    Dr_EmployedID = data.dr_EmployedID
                                    $("#modalReception").modal();
                                    document.getElementById("TitleEvaluation").innerHTML = data.type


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
                                                                    document.getElementById('PositionD').innerHTML = `CARGO ACTUAL: ${res.data.position}`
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
                                                                        Year = dataEv[i].year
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
                                                                            fontSize: 8,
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
                                                                    document.getElementById("manual").src = doc.output('datauristring')
                                                                })
                                                        })
                                                })

                                        })
                                }
                            }

                            if (action == 'pdf') {
                                pdf(data)
                            }
                        });


                    }
                })
                .catch(function (error) {
                    if (error.response) {
                        swal({
                            title: "Error de Connection",
                            text: "Contactarse con Mesa de Ayuda",
                            icon: "error",
                        });
                    }
                });
        }

        function sendReception() {
            axios.post(`${url}/EvaluationTracking/Post`, {
                Date: new Date(),
                Status: "Recibido",
                EvaluationID: +EvaluationID,
                Year: Year,
                Type: Type,
                Observations: document.getElementById(`Observation`).value,
                Em_EmployedID: +Employed,
                EmployedID: +Employed,
                Dr_EmployedID: +Dr_EmployedID,
                User: localStorage.getItem('User')
            }).then(function (response) {
                swal({
                    title: `${Type} Guardado`,
                    icon: "success",
                    timer: 3000
                });
                window.location.replace(`./Reception.html`)

            })
        }

        function sendComplete() {
            axios.post(`${url}/EvaluationTracking/Post`, {
                Date: new Date(),
                Status: "Completado",
                EvaluationID: +EvaluationID,
                Year: Year,
                Type: Type,
                Observations: document.getElementById(`Observation`).value,
                Em_EmployedID: +Employed,
                EmployedID: +Employed,
                Dr_EmployedID: +Dr_EmployedID,
                User: localStorage.getItem('User')
            }).then(function (response) {
                swal({
                    title: `${Type} Guardado`,
                    icon: "success",
                    timer: 3000
                });
                window.location.replace(`./Reception.html`)

            })
        }

        setInterval(() => {
            refreshTable('table', `${url}/DepartamentDependency/Reception/${Departament}`)
        }, 100000);

        break;
}
