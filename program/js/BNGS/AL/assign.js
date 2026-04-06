switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var ArrayValues = [];
        var IdAll = []
        var IdAssign = []
        var DescriptionAll = []
        var BNAll = []
        var TradeMarkAll = []
        var ExemplarAll = []
        var SerialAll = []
        var ColorAll = []
        var DateA = new Date()
        var DepartamentID = 0
        var ValuesLength = 0
        var No = 0
        var doc = new jsPDF("p", "mm", "a4");
        security()

        function Get() {
            axios.get(`${url}/Equipment/GetExistent`, {
                responseType: 'json'
            })
                .then(function (res) {
                    AllData(res.data)
                    if (res.status == 200) {
                        var table = $('#table').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    data: null,
                                    className: "center",
                                    defaultContent: "<input data-toggle=\"tooltip\" type=\"checkbox\" data-placement=\"top\" name=\"checkbox\" id=\"selectName\"/>"
                                },
                                { data: 'description' },
                                { data: 'originE' },
                                { data: 'tradeMark' },
                                { data: 'exemplar' },
                                { data: 'year' },
                                { data: 'color' },
                                { data: 'chassis' },
                                { data: 'licensePlate' },
                                { data: 'serial' },
                                { data: 'bn' },
                                { data: 'status' },
                                { data: 'user' },
                                { data: 'date' }
                            ],
                            aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
                            fixedHeader: true,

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
                        $('#table tbody').on('click', 'input', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();
                            if (action == 'selectName') {
                                const IdConfirm = ArrayValues.find(element => element == data.id)
                                if (IdConfirm == data.id) {
                                    ArrayValues = arrayRemove(ArrayValues, data.id)
                                    DescriptionAll = arrayRemove(DescriptionAll, data.description)
                                    BNAll = arrayRemove(BNAll, data.bn)
                                    TradeMarkAll = arrayRemove(TradeMarkAll, data.tradeMark)
                                    ExemplarAll = arrayRemove(ExemplarAll, data.exemplar)
                                    SerialAll = arrayRemove(SerialAll, data.serial)
                                    ColorAll = arrayRemove(ColorAll, data.color)
                                } else {
                                    ArrayValues.push(data.id)
                                    DescriptionAll.push(data.description)
                                    BNAll.push(data.bn)
                                    TradeMarkAll.push(data.tradeMark)
                                    ExemplarAll.push(data.exemplar)
                                    SerialAll.push(data.serial)
                                    ColorAll.push(data.color)
                                }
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

        function Classification() {
            var select = document.getElementById("Classification");
            axios.get(`${url}/Classification/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].description
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    $('#Classification').selectpicker('refresh');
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

        function confirmDepartament() {
            $("#request").modal('hide');
            waiting()
            var Departament = document.getElementById('Departament').value
            var AddDepartament = document.getElementById('AddDepartament').value
            switch (true) {
                case Departament == '-1':
                    axios.post(`${url}/Addressed/Post`, {
                        Name: AddDepartament
                    }).then(function (response) {
                        document.getElementById('DVision').hidden = true
                        DepartamentID = response.data
                        save(AddDepartament)
                    }).catch(function (error) {
                        if (error.response) {
                            swal({
                                title: "Error de Connection",
                                text: "Contactarse con Mesa de Ayuda",
                                icon: "error",
                            });
                        }
                    });
                    break;

                case Departament == '':
                    swal({
                        title: "Debe completar el campo Departamento para continuar",
                        icon: "warning"
                    });
                    break;

                default:
                    save(Departament)
                    break;
            }
        }

        function save(Departament) {
            waiting()
            var Employed = document.getElementById('Employed').value
            var Departament = document.getElementById('Departament').value
            var Date = `${DateA.getFullYear()}-${DateA.getMonth() + 1}-${DateA.getDate()}`
            var DateReal = DateA
            var User = localStorage.getItem('User')
            axios.get(`${url}/Assign/GetNo`, {
                responseType: 'json'
            })
                .then(function (res) {
                    No = res.data
                    for (var i = 0; i < ArrayValues.length; i++) {
                        var amount = 1;
                        axios.post(`${url}/Assign/Post`, {
                            Departament: Departament,
                            EmployedName: Employed,
                            Amount: 1,
                            User: User,
                            Date: Date,
                            DateReal: DateReal,
                            ClassificationID: 0,
                            No: No,
                            EquipmentID: ArrayValues[i],
                            DepartamentID: DepartamentID
                        }).then(function (response) {
                            waiting()
                            amount++
                            if (amount == ArrayValues.length || ArrayValues.length == 1) {
                                ValuesLength = ArrayValues.length
                                pdf(0, 14)
                            }
                        }).catch(function (error) {
                            waiting()
                        });
                    }
                    waiting()
                })
        }

        function removeOptions(selectElement) {
            var i, L = selectElement.options.length - 1;
            for (i = L; i >= 1; i--) {
                selectElement.remove(i);
            }
        }

        function refreshTable(tableId, urlData) {
            axios.get(`${urlData}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var json = res.data
                    document.getElementById('TitleDocument').innerHTML = `Total de Datos: ${json.length}`
                    table = $(tableId).dataTable();
                    oSettings = table.fnSettings();

                    table.fnClearTable(this);
                    for (var i = 0; i < json.length; i++) {
                        table.oApi._fnAddData(oSettings, json[i]);
                    }

                    oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                    table.fnDraw();
                });
        }

        function clean() {
            ArrayValues = []
            IdAll = []
            DescriptionAll = []
            BNAll = []
            TradeMarkAll = []
            ExemplarAll = []
            SerialAll = []
            ColorAll = []
            Classification()
            Addressed()
            $('input[type="text"]').val('');
            $('input[type="date"]').val('');
            $('input[type="number"]').val('');
            $('select').val('');
            $('#Classification').selectpicker('refresh');
            $('#Description').selectpicker('refresh');
            $('#Departament').selectpicker('refresh');
            document.getElementById('EVision').hidden = true
            document.getElementById('DVision').hidden = true
            var tbody = document.querySelector("#tableAssign tbody");
            tbody = ""
            $('#table').empty();
            $('#table').DataTable().destroy();
            Get()
        }

        function waiting() {
            swal({
                title: "Espere unos segundos..",
                text: "No presione nada",
                icon: "warning",
                buttons: false
            });
        }

        function selectAll() {
            var ele = document.getElementsByName('checkbox');
            if (ele[1].checked == false) {
                for (var i = 0; i < ele.length; i++) {
                    if (ele[i].type == 'checkbox')
                        ele[i].checked = true;
                    ArrayValues = IdAll
                }
            } else {
                for (var i = 0; i < ele.length; i++) {
                    if (ele[i].type == 'checkbox')
                        ele[i].checked = false;
                    ArrayValues = []
                }
            }
        }

        function AllData(data) {
            for (var i = 0; i < data.length; i++) {
                IdAll.push(data[i].id);
                DescriptionAll.push(data[i].description)
                BNAll.push(data[i].bn)
                TradeMarkAll.push(data[i].tradeMark)
                ExemplarAll.push(data[i].exemplar)
                SerialAll.push(data[i].serial)
                ColorAll.push(data[i].color)
            }

        }

        function Addressed() {
            var select = document.getElementById("Departament");
            removeOptions(select)
            axios.get(`${url}/Addressed/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var el = document.createElement("option");
                        el.textContent = opt;
                        el.value = opt;
                        select.appendChild(el);
                    }
                    var opt = 'OTROS'
                    var option = document.createElement("option");
                    option.textContent = opt;
                    option.value = '-1';
                    select.appendChild(option);
                    $(`#Departament`).selectpicker('refresh');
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

        function confirmName(Data) {
            var x = document.getElementById(Data);
            var i = x.selectedIndex;
            return x.options[i].text
        }

        function arrayRemove(arr, value) {
            return arr.filter(function (ele) {
                return ele != value;
            });
        }

        function editionDate(date) {
            var elem = date.split('-')
            dia = elem[2]
            mes = elem[1]
            year = elem[0]
            return `${dia}-${mes}-${year}`
        }

        function pdf(i, amount) {
            var RequestDate = editionDate(document.getElementById('RequestDate').value)
            var value = i - 2
            doc.setFont("Times-Roman");
            var pageHeight = 0;
            pageHeight = doc.internal.pageSize.height;
            specialElementHandlers = {
                '#bypassme': function (element, renderer) {
                    return true
                }
            };
            margins = {
                top: 150,
                bottom: 60,
                left: 40,
                right: 40,
                width: 600
            };
            doc.setLineWidth(2);
            doc.setFontType('bold')
            doc.setFontSize(10);
            doc.text(82, 75, "SOLICITUD DE EQUIPOS");
            doc.text(50, 90, 'PEDIDO NO. ')
            doc.text(130, 90, 'FECHA: ')
            doc.text(15, 100, 'DEPARTAMENTO SOLICITANTE: ')
            doc.text(15, 105, `FECHA DE SOLICITUD: `)
            doc.setFontSize(10);
            doc.setFontType('normal')
            doc.text(76, 100, document.getElementById('Departament').value)
            doc.text(75, 90, `${No}`)
            doc.text(145, 90, `${DateA.getDate()}-${DateA.getMonth() + 1}-${DateA.getFullYear()}`)
            doc.text(60, 105, RequestDate)
            if (ArrayValues.length <= 14) {
                $("#tableAssign tbody tr").empty();
                for (i; i < ValuesLength; i++) {
                    var rows = "";
                    rows += "<td>" + DescriptionAll[i] + "</td><td>" + `1` + "</td><td>" + BNAll[i] + "</td><td>" + TradeMarkAll[i] +
                        "</td><td>" + ExemplarAll[i] + "</td><td>" + SerialAll[i] + "</td><td>" + ColorAll[i] + "</td>";
                    var tbody = document.querySelector("#tableAssign tbody");
                    var tr = document.createElement("tr");
                    tr.id = i
                    tr.innerHTML = rows;
                    tbody.appendChild(tr)
                }
                var rows = "";
                rows += "<td><b>" + `TOTAL ACTÍVOS` + "</b></td><td>" + ValuesLength + "</td><td>" + `` + "</td><td>" + `` +
                    "</td><td>" + `` + "</td><td>" + `` + "</td><td>" + `` + "</td>";
                var tbody = document.querySelector("#tableAssign tbody");
                var tr = document.createElement("tr");
                tr.innerHTML = rows;
                tbody.appendChild(tr)
                doc.autoTable({
                    html: '#tableAssign',
                    startY: 115,
                    theme: 'grid',
                    headStyles: {
                        minCellHeight: 5,
                        fontStyle: 'bold',
                        halign: 'center',
                    },
                    styles: {
                        fontSize: 8,
                        minCellHeight: 5,
                        font: "Times-Roman",
                    }
                })
                doc.setFontType('bold')
                doc.setDrawColor(0, 0, 0);
                doc.line(37, 240, 75, 240);
                doc.text(40, 250, `SOLICITADO POR`)
                doc.line(81, 240, 119, 240);
                doc.text(84, 250, `AUTORIZADO POR`)
                doc.line(127, 240, 165, 240);
                doc.text(130, 250, `APROBADO POR`)
                doc.save(`${No}.pdf`);
            } else {
                ArrayValues.length = ArrayValues.length - 14
                if (document.getElementById(value) == null) {
                    for (i; i < 14; i++) {
                        var rows = "";
                        rows += "<td>" + DescriptionAll[i] + "</td><td>" + `1` + "</td><td>" + BNAll[i] + "</td><td>" + TradeMarkAll[i] +
                            "</td><td>" + ExemplarAll[i] + "</td><td>" + SerialAll[i] + "</td><td>" + ColorAll[i] + "</td>";
                        var tbody = document.querySelector("#tableAssign tbody");
                        var tr = document.createElement("tr");
                        tr.id = i
                        tr.innerHTML = rows;
                        tbody.appendChild(tr)
                    }
                } else {
                    $("#tableAssign tbody tr").empty();
                    for (i; i < amount; i++) {
                        var rows = "";
                        rows += "<td>" + DescriptionAll[i] + "</td><td>" + `1` + "</td><td>" + BNAll[i] + "</td><td>" + TradeMarkAll[i] +
                            "</td><td>" + ExemplarAll[i] + "</td><td>" + SerialAll[i] + "</td><td>" + ColorAll[i] + "</td>";
                        var tbody = document.querySelector("#tableAssign tbody");
                        var tr = document.createElement("tr");
                        tr.id = i
                        tr.innerHTML = rows;
                        tbody.appendChild(tr)
                    }
                }
                doc.autoTable({
                    html: '#tableAssign',
                    startY: 115,
                    theme: 'grid',
                    headStyles: {
                        minCellHeight: 5,
                        fontStyle: 'bold',
                        halign: 'center',
                    },
                    styles: {
                        fontSize: 8,
                        minCellHeight: 5,
                        font: "Times-Roman",
                    }
                })
                doc.addPage()
                pdf(i + 1, amount + 14)
            }
            window.location.replace('/view/BNGS/AL/List.html')
        }

        function RequestDateC() {
            $("#request").modal();
        }

        document.getElementById('Departament').addEventListener("change", function (event) {
            var select = document.getElementById("Employed");
            if (document.getElementById('Departament').value == '-1') {
                document.getElementById('DVision').hidden = false
                document.getElementById('EVision').hidden = true
            } else {
                document.getElementById('DVision').hidden = true
                removeOptions(select)
                axios.get(`${url}/Correspondence/GetEmployedDP/${document.getElementById('Departament').value}`, {
                    responseType: 'json'
                })
                    .then(function (res) {
                        document.getElementById('EVision').hidden = false
                        var data = res.data;
                        for (var i = 0; i < data.length; i++) {
                            var opt = data[i].name
                            var el = document.createElement("option");
                            el.textContent = opt;
                            el.value = opt;
                            select.appendChild(el);
                        }
                        $(`#Employed`).selectpicker('refresh');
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
        });

        document.getElementById('Classification').addEventListener("change", function (event) {
            var ClassificationID = document.getElementById('Classification')
            var select = document.getElementById('Description')
            refreshTable('table', `${url}/Equipment/GetClassification/${ClassificationID.value}/0`)
            axios.get(`${url}/DescriptionEquipment/GetClassification/${ClassificationID.value}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var option = document.createElement("option");
                        option.textContent = opt;
                        option.value = data[i].id;
                        select.appendChild(option);
                    }
                    $('#Description').selectpicker('refresh');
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

        })

        document.getElementById('Description').addEventListener("change", function (event) {
            var ClassificationID = document.getElementById('Classification')
            var Description = document.getElementById('Description')
            refreshTable('table', `${url}/Equipment/GetDescription/${ClassificationID.value}/${Description.value}/0`)

        })
        break;
}