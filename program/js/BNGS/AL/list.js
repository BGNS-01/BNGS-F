switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:

        var DateA = new Date()
        var Day = DateA.getDate()
        var Month = DateA.getMonth() + 1;
        var Id = 0
        var AssignId = 0
        var DescriptionEquipmentID = 0
        var OriginID = 0
        var AddDescription = document.getElementById('AddDescription')
        var AddOrigin = document.getElementById('AddOrigin')
        security()

        function Get() {
            axios.get(`${url}/Equipment/GetExistent`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $.fn.dataTable.ext.errMode = 'none';

                        var table = $('#table').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'no' },
                                { data: 'description' },
                                { data: 'originE' },
                                { data: 'cost' },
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
                                { data: 'date' },
                                { data: 'departament' },
                                { data: 'employedName' },
                                { data: 'userAssign' },
                                { data: 'dateAssign' },
                            ],

                            dom: 'Bfrtip',
                            buttons: [
                                {
                                    extend: 'excelHtml5',
                                    text: '<button class="btn btn-success">Excel</button>',
                                },
                                {
                                    text: '<button class="btn btn-danger" onclick="pdf()">PDF</button>'
                                }
                            ],
                            aLengthMenu: [[-1], []],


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
                        table.columns([0, 13, 14, 15, 16]).visible(false);
                        $('#table tbody').on('click', 'tr', function () {
                            var data = table.row(this).data();
                            if (data.assignID == 0) {
                                $('#edition').modal();
                                AssignId = data.assignID
                                Id = data.id
                                document.getElementById('ClassificationE').value = data.classificationID
                                axios.get(`${url}/DescriptionEquipment/GetClassification/${data.classificationID}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        removeOptions(document.getElementById('DescriptionE'))
                                        var datas = res.data;
                                        for (var i = 0; i < datas.length; i++) {
                                            var opt = datas[i].name
                                            var option = document.createElement("option");
                                            option.textContent = opt;
                                            option.value = datas[i].id;
                                            document.getElementById('DescriptionE').appendChild(option);
                                        }
                                        var opt = 'OTROS'
                                        var option = document.createElement("option");
                                        option.textContent = opt;
                                        option.value = '-1';
                                        document.getElementById('DescriptionE').appendChild(option);
                                        document.getElementById('Origin').value = data.originID
                                        document.getElementById('Cost').value = data.cost
                                        document.getElementById('Color').value = data.color
                                        document.getElementById('Chassis').value = data.chassis
                                        document.getElementById('LicensePlate').value = data.licensePlate
                                        document.getElementById('Status').value = data.status
                                        document.getElementById('TradeMark').value = data.tradeMark
                                        document.getElementById('Exemplar').value = data.exemplar
                                        document.getElementById('Serial').value = data.serial
                                        document.getElementById('BN').value = data.bn
                                        document.getElementById('Year').value = data.year
                                        document.getElementById('DescriptionE').value = data.descriptionEquipmentID
                                        $('#DescriptionE').selectpicker('refresh');
                                        $('#ClassificationE').selectpicker('refresh');
                                        $('#Origin').selectpicker('refresh');
                                        $('#Status').selectpicker('refresh');
                                    })
                                e.stopPropagation()
                            } else {
                                assignList(data.assignID)
                                $('#modalAssign').modal();
                                e.stopPropagation()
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

        // funcion para Cargar Classification al campo <select>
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

        function Origins() {
            var select = document.getElementById("Origin");
            axios.get(`${url}/Origin/GetAll`, {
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
                    var opt = 'OTROS'
                    var option = document.createElement("option");
                    option.textContent = opt;
                    option.value = '-1';
                    select.appendChild(option);
                    $('#Origin').selectpicker('refresh');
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

        function Addressed() {
            var select = document.getElementById("Departament");
            removeOptions(select)
            axios.get(`${url}/Addressed/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var data = res.data;
                    console.log(data)
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var el = document.createElement("option");
                        el.textContent = opt;
                        el.value = opt;
                        select.appendChild(el);
                    }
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

        document.getElementById('TypeDocument').addEventListener("change", function (event) {
            var table = $('#table').DataTable();
            if (document.getElementById('TypeDocument').value == '0') {
                table.columns([0, 13, 14, 15, 16]).visible(false);
                document.getElementById('AssignHidden').hidden = true
            } else {
                table.columns([0, 13, 14, 15, 16]).visible(true);
                document.getElementById('AssignHidden').hidden = false
            }
            switch (true) {
                case document.getElementById('TypeDocument').value == 0 && document.getElementById('Classification').value == 0:
                    refreshTable('table', `${url}/Equipment/GetExistent`)
                    break;
                case document.getElementById('TypeDocument').value != 0 && document.getElementById('Classification').value == 0:
                    refreshTable('table', `${url}/Equipment/GetAssign`)
                    break;
                case document.getElementById('Classification').value != 0 && document.getElementById('Description').value == 0:
                    refreshTable('table', `${url}/Equipment/GetClassification/${document.getElementById('Classification').value}/${document.getElementById('TypeDocument').value}`)
                    break
                case document.getElementById('Classification').value != 0 && document.getElementById('Description').value != 0:
                    refreshTable('table', `${url}/Equipment/GetDescription/${document.getElementById('Classification').value}/${document.getElementById('Description').value}/${document.getElementById('TypeDocument').value}`)
                    break
            }
        })

        document.getElementById('Departament').addEventListener("change", function (event) {
            switch (true) {
                case document.getElementById('Departament').value == '' && document.getElementById('InitialDate').value != '' && document.getElementById('FinalDate').value != '':
                    refreshTable('table', `${url}/Equipment/GetDates/${document.getElementById('InitialDate').value}/${document.getElementById('FinalDate').value}`)
                    break;
                case document.getElementById('InitialDate').value != '' && document.getElementById('FinalDate').value != '' && document.getElementById('Departament').value != '':
                    refreshTable('table', `${url}/Equipment/GetDepartamentDates/${document.getElementById('Departament').value}/${document.getElementById('InitialDate').value}/${document.getElementById('FinalDate').value}`)
                    break
                case document.getElementById('InitialDate').value == '' && document.getElementById('FinalDate').value == '' && document.getElementById('Departament').value != '':
                    refreshTable('table', `${url}/Equipment/GetDepartament/${document.getElementById('Departament').value}`)
                    break
            }
        })

        document.getElementById('FinalDate').addEventListener("change", function (event) {
            switch (true) {
                case document.getElementById('Departament').value == '' && document.getElementById('InitialDate').value != '' && document.getElementById('FinalDate').value != '':
                    refreshTable('table', `${url}/Equipment/GetDates/${document.getElementById('InitialDate').value}/${document.getElementById('FinalDate').value}`)
                    break;
                case document.getElementById('InitialDate').value != '' && document.getElementById('FinalDate').value != '' && document.getElementById('Departament').value != '':
                    refreshTable('table', `${url}/Equipment/GetDepartamentDates/${document.getElementById('Departament').value}/${document.getElementById('InitialDate').value}/${document.getElementById('FinalDate').value}`)
                    break
                case document.getElementById('InitialDate').value == '' && document.getElementById('FinalDate').value == '' && document.getElementById('Departament').value != '':
                    refreshTable('table', `${url}/Equipment/GetDepartament/${document.getElementById('Departament').value}`)
                    break
            }
        })

        document.getElementById('InitialDate').addEventListener("change", function (event) {
            switch (true) {
                case document.getElementById('Departament').value == '' && document.getElementById('InitialDate').value != '' && document.getElementById('FinalDate').value != '':
                    refreshTable('table', `${url}/Equipment/GetDates/${document.getElementById('InitialDate').value}/${document.getElementById('FinalDate').value}`)
                    break;
                case document.getElementById('InitialDate').value != '' && document.getElementById('FinalDate').value != '' && document.getElementById('Departament').value != '':
                    refreshTable('table', `${url}/Equipment/GetDepartamentDates/${document.getElementById('Departament').value}/${document.getElementById('InitialDate').value}/${document.getElementById('FinalDate').value}`)
                    break
                case document.getElementById('InitialDate').value == '' && document.getElementById('FinalDate').value == '' && document.getElementById('Departament').value != '':
                    refreshTable('table', `${url}/Equipment/GetDepartament/${document.getElementById('Departament').value}`)
                    break
            }
        })

        document.getElementById('Classification').addEventListener("change", function (event) {
            var ClassificationID = document.getElementById('Classification')
            var select = document.getElementById('Description')
            axios.get(`${url}/DescriptionEquipment/GetClassification/${ClassificationID.value}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    refreshTable('table', `${url}/Equipment/GetClassification/${ClassificationID.value}/${document.getElementById('TypeDocument').value}`)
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
            refreshTable('table', `${url}/Equipment/GetDescription/${ClassificationID.value}/${Description.value}/${document.getElementById('TypeDocument').value}`)

        })

        function removeOptions(selectElement) {
            var i, L = selectElement.options.length - 1;
            for (i = L; i >= 1; i--) {
                selectElement.remove(i);
            }
        }

        // Espere unos segundos 
        function waiting() {
            swal({
                title: "Espere unos segundos..",
                text: "No presione nada",
                icon: "warning",
                buttons: false
            });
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
            Id = 0
            Classification()
            Origins()
            refreshTable('table', `${url}/Equipment/GetExistent`)
            $('input[type="text"]').val('');
            $('input[type="date"]').val('');
            $('input[type="number"]').val('');
            $('select').val('');
            $('#Classification').selectpicker('refresh');
            $('#Description').selectpicker('refresh');
            document.getElementById("Select").selected = true;
            $('#TypeDocument').selectpicker('refresh');
        }

        function pdf() {
            var Title;
            var y = 20;
            x = 310
            var table = $('#table').DataTable();
            switch (true) {
                case document.getElementById('Classification').value == 0 && document.getElementById('TypeDocument').value != 0:
                    Title = `Lista General de Productos Asignados`
                    table.columns([11, 12, 15, 16]).visible(false);
                    break;
                case document.getElementById('Classification').value == 0 && document.getElementById('TypeDocument').value == 0:
                    Title = `Lista General de Productos Existentes`
                    break;
                case document.getElementById('Classification').value != 0 && document.getElementById('TypeDocument').value == 0:
                    x = 230
                    var z = document.getElementById('Classification');
                    var i = z.selectedIndex;
                    z = z.options[i].text
                    Title = `Productos Existentes -${z}`
                    break;
                case document.getElementById('Classification').value != 0 && document.getElementById('TypeDocument').value != 0:
                    x = 230
                    var z = document.getElementById('Classification');
                    var i = z.selectedIndex;
                    z = z.options[i].text
                    Title = `Productos Asignados - ${z}`
                    table.columns([0, 11, 12, 15, 16]).visible(false);
                    break;
            }


            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Time-Roman");
            var htmlstring = '';
            var tempVarToCheckPageHeight = 0;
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
            doc.text(x, y = y + 30, Title);

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Time-Roman" },
                theme: 'grid',
                styles: {
                    minCellHeight: 5
                }
            })
            doc.save(`${Title}.pdf`);
            table.columns([11, 12, 13, 14, 15, 16]).visible(true);
        }

        function assignList(id) {
            axios.get(`${url}/Assign/GetId/${id}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById("TableDepartament").innerHTML = res.data.departament
                    document.getElementById("TableEmployed").innerHTML = res.data.employedName
                    document.getElementById("TableUser").innerHTML = res.data.user
                    document.getElementById("TableDate").innerHTML = res.data.date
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

        // funcion para Cargar Classification al campo <select>
        function ClassificationE() {
            var select = document.getElementById("ClassificationE");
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
                    $('#ClassificationE').selectpicker('refresh');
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

        function Origins() {
            var select = document.getElementById("Origin");
            axios.get(`${url}/Origin/GetAll`, {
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
                    var opt = 'OTROS'
                    var option = document.createElement("option");
                    option.textContent = opt;
                    option.value = '-1';
                    select.appendChild(option);
                    $('#Origin').selectpicker('refresh');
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

        function save() {
            waiting()
            var ClassificationID = document.getElementById('ClassificationE').value
            confirmID(document.getElementById('Origin').value, 'Origin', 'OriginInput', 'Origin', ClassificationID)
        }

        function saveData() {
            var ClassificationID = document.getElementById('ClassificationE').value
            var Description = confirmName(document.getElementById('DescriptionE').value, 'DescriptionE', 'DescriptionInput')
            var Color = document.getElementById('Color').value
            var Year = document.getElementById('Year').value
            var Chassis = document.getElementById('Chassis').value
            var OriginE = confirmName(document.getElementById('Origin').value, 'Origin', 'OriginInput')
            var LicensePlate = document.getElementById('LicensePlate').value
            var Status = document.getElementById('Status').value
            var Cost = +document.getElementById('Cost').value
            var TradeMark = document.getElementById('TradeMark').value
            var Exemplar = document.getElementById('Exemplar').value
            var Serial = document.getElementById('Serial').value
            var BN = document.getElementById('BN').value
            var User = localStorage.getItem('User')
            var Date = `${DateA.getFullYear()}-${Month}-${Day}`
            var DateReal = DateA;
            switch (true) {
                case Status == '' || ClassificationID == '' || Description == '' || OriginE == '':
                    swal({
                        title: "Valor Nulo",
                        text: "Los * señalados son campos obligatorios",
                        icon: "warning",
                    });
                    break;
                default:
                    if (document.getElementById('DescriptionInput').value == '') {
                        axios.put(`${url}/Equipment/Put/${Id}`, {
                            ID: Id,
                            Description: Description,
                            Color: Color,
                            Cost: Cost,
                            Year: Year,
                            Chassis: Chassis,
                            OriginE: OriginE,
                            LicensePlate: LicensePlate,
                            Status: Status,
                            TradeMark: TradeMark,
                            Exemplar: Exemplar,
                            Serial: Serial,
                            BN: BN,
                            User: User,
                            Date: Date,
                            DateReal: DateReal,
                            ClassificationID: +ClassificationID,
                            OriginID: +OriginID,
                            AssignID: AssignId,
                            DescriptionEquipmentID: +document.getElementById('DescriptionE').value
                        }).then(function (response) {
                            refreshTable('table', `${url}/Equipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
                            clean()
                            $('#edition').modal('hide');
                            swal({
                                title: "Datos Editados",
                                icon: "success",
                                buttons: false,
                                timer: 3000
                            });
                        }).catch(function (error) {
                            if (error.response) {
                                swal({
                                    title: "Error de Connection",
                                    text: "Contactarse con Mesa de Ayuda",
                                    icon: "error",
                                });
                            }
                        });
                    } else {
                        axios.get(`${url}/DescriptionEquipment/GetID/${document.getElementById('DescriptionInput').value}`, {
                            responseType: 'json'
                        })
                            .then(function (res) {
                                DescriptionEquipmentID = res.data
                                axios.put(`${url}/Equipment/Put/${Id}`, {
                                    ID: Id,
                                    Description: Description,
                                    Color: Color,
                                    Year: Year,
                                    Cost: Cost,
                                    Chassis: Chassis,
                                    OriginE: OriginE,
                                    LicensePlate: LicensePlate,
                                    Status: Status,
                                    TradeMark: TradeMark,
                                    Exemplar: Exemplar,
                                    Serial: Serial,
                                    BN: BN,
                                    User: User,
                                    Date: Date,
                                    DateReal: DateReal,
                                    ClassificationID: +ClassificationID,
                                    OriginID: +OriginID,
                                    AssignID: AssignId,
                                    DescriptionEquipmentID: +DescriptionEquipmentID
                                }).then(function (response) {
                                    refreshTable('table', `${url}/Equipment/GetExistent`)
                                    clean()
                                    swal({
                                        title: "Datos Editados",
                                        icon: "success",
                                        buttons: false,
                                        timer: 3000
                                    });
                                }).catch(function (error) {
                                    if (error.response) {
                                        swal({
                                            title: "Error de Connection",
                                            text: "Contactarse con Mesa de Ayuda",
                                            icon: "error",
                                        });
                                    }
                                });
                            }).catch(function (error) {
                                axios.post(`${url}/DescriptionEquipment/Post`, {
                                    Name: document.getElementById('DescriptionInput').value,
                                    ClassificationID: +ClassificationID,
                                }).then(function (response) {
                                    DescriptionEquipmentID = response.data
                                    saveData()
                                }).catch(function (error) {
                                    if (error.response) {
                                        swal({
                                            title: "Error de Connection",
                                            text: "Contactarse con Mesa de Ayuda",
                                            icon: "error",
                                        });
                                    }
                                });
                            });
                    }
                    break;
            }
        }

        function confirmName(Data, RealData, DataInput) {
            if (Data == '-1') {
                return document.getElementById(DataInput).value
            } else {
                var x = document.getElementById(RealData);
                var i = x.selectedIndex;
                return x.options[i].text
            }
        }

        function confirmID(Data, RealData, DataInput, Controller, ClassificationID) {
            if (Data == '-1') {
                axios.post(`${url}/${Controller}/Post`, {
                    Name: document.getElementById(DataInput).value,
                    ClassificationID: +ClassificationID,
                }).then(function (response) {
                    OriginID = +response.data
                    saveData()
                }).catch(function (error) {
                    if (error.response) {
                        swal({
                            title: "Error de Connection",
                            text: "Contactarse con Mesa de Ayuda",
                            icon: "error",
                        });
                    }
                });
            } else {
                if (RealData == 'DescriptionE') {
                    DescriptionEquipmentID = +document.getElementById(RealData).value
                    return DescriptionEquipmentID
                } else {
                    OriginID = +document.getElementById(RealData).value
                    saveData()
                }
            }
        }

        document.getElementById('ClassificationE').addEventListener("change", function (event) {
            var ClassificationID = document.getElementById('ClassificationE')
            var select = document.getElementById('DescriptionE')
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
                    var opt = 'OTROS'
                    var option = document.createElement("option");
                    option.textContent = opt;
                    option.value = '-1';
                    select.appendChild(option);
                    $('#DescriptionE').selectpicker('refresh');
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

        document.getElementById('DescriptionE').addEventListener("change", function (event) {
            if (document.getElementById('DescriptionE').value == '-1') {
                AddDescription.hidden = false
            }
            else {
                AddDescription.hidden = true
            }

        })

        document.getElementById('Origin').addEventListener("change", function (event) {
            if (document.getElementById('Origin').value == '-1') {
                AddOrigin.hidden = false
            }
            else {
                AddOrigin.hidden = true
            }

        })
        break;
}