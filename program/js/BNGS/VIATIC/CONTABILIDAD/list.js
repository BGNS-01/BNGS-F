switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:

        var Employed = []
        var EmployedID = 0
        var Cost
        var StatusM = ''
        var DepartamentID = 0
        var CategoryID = []
        var CostLunchA = []
        var IDS = []
        var Code = 0
        var ID = 0
        // Seguridad
        security()
        costLunch()

        //Lista General
        function GetAll() {
            axios.get(`${url}/ViaticTracking/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {

                        axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                        })
                            .then(function (response) {

                                var table = $('#table').DataTable({

                                    //Agregando datos recibidos a aray data
                                    data: res.data,

                                    //Columnas de las tablas
                                    columns: [
                                        { data: 'id', "visible": false },
                                        {
                                            data: 'date',
                                            render: function b(data) {
                                                if (response.data == 'C')
                                                    return '<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Editar \" data-placement=\"top\" id=\"update\" class=\"btn btn-outline-primary\"><i class=\"bi bi-pen-fill\"></i></button><button data-toggle=\"tooltip\" title=\"PDF\" data-placement=\"top\" id=\"PDF\" class=\"btn btn-danger\"><i class=\"bi bi-file-earmark-pdf\"></i></button><button data-toggle=\"tooltip\" title=\"Detalles\" data-placement=\"top\" id=\"delete\" class=\"btn btn-outline-danger\">x</button></div>'
                                                else
                                                    return "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Editar \" data-placement=\"top\" id=\"update\" class=\"btn btn-outline-primary\"><i class=\"bi bi-pen-fill\"></i></button><button data-toggle=\"tooltip\" title=\"PDF\" data-placement=\"top\" id=\"PDF\" class=\"btn btn-danger\"><i class=\"bi bi-file-earmark-pdf\"></i></button></div>"

                                            }
                                        },
                                        { data: 'code' },
                                        { data: 'status' },
                                        { data: 'statusMoney' },
                                        { data: 'province' },
                                        { data: 'user' },
                                        { data: 'dateUser' },
                                        { data: 'departament' },
                                        { data: 'observations' },
                                    ],
                                    aLengthMenu: [[25, 50, 100], [25, 50, 100]],
                                    "order": [[0, "desc"]],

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
                                $('#table tbody').on('click', 'tr', function () {
                                    var data = table.row(this).data();
                                    $('#historytable').DataTable().destroy();
                                    history(data.code)
                                    $('#modalHistory').modal();
                                    e.stopPropagation()

                                });

                                $('#table tbody').on('click', 'button', function () {
                                    var action = this.id;
                                    var data = table.row($(this).parents('tr')).data();

                                    if (action == 'update') {
                                        ID = data.id
                                        DepartamentID = data.departamentID
                                        Code = data.code
                                        TableData(data.code)
                                        e.stopPropagation()

                                    }

                                    if (action == 'delete') {
                                        swal({
                                            title: `Desea eliminar el viatico ${data.code}`,
                                            icon: `warning`,
                                            buttons: {
                                                cancel: "Cancelar",
                                                Ok: true

                                            },
                                        })
                                            .then((value) => {
                                                switch (value) {
                                                    case "Ok":
                                                        axios.delete(`${url}/ViaticTracking/DeleteViatic/${data.code}`, {
                                                        }).then(function (response) {
                                                            swal({
                                                                title: "Codigo Eliminado",
                                                                icon: "warning",
                                                                buttons: false,
                                                                time: 3000
                                                            });
                                                            window.location.replace('/view/BNGS/VIATIC/CONTABILIDAD/List.html')
                                                        })
                                                        break;
                                                    default:
                                                        break;
                                                }

                                            }); e.stopPropagation()

                                    }
                                    if (action == "PDF") {
                                        axios.get(`${url}/Viatic/GetPDF/${data.code}`, {
                                            responseType: 'json'
                                        })
                                            .then(function (res) {
                                                if (res.status == 200) {
                                                    $("#modalPDF").modal();
                                                    document.getElementById('detailsPDF').src = `data:application/pdf;base64,${res.data}`
                                                    document.getElementById('detailsPDF').name = `Document`
                                                }
                                            })
                                            .catch(function (error) {
                                                if (error.response) {
                                                    swal({
                                                        title: "No se ha adjuntado ningún PDF",
                                                        icon: "warning",
                                                        buttons: false,
                                                        timer: 5000
                                                    });
                                                }
                                            });
                                        e.stopPropagation()

                                    }
                                    if (action == "send") {
                                        axios.get(`${url}/ViaticHistory/SendTo/${data.code}/${localStorage.getItem("User")}`, {
                                            responseType: 'json'
                                        })
                                            .then(function (res) {
                                                Code = data.code
                                                $("#modalSend").modal();
                                            })
                                            .catch(function (error) {
                                                if (error.response) {
                                                    swal({
                                                        title: "Documento asignado",
                                                        icon: "warning",
                                                        buttons: false,
                                                        timer: 5000
                                                    });
                                                }
                                            });
                                        e.stopPropagation()

                                    }

                                });

                            })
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

        function selectEdition() {
            $("#edition").modal();

        }

        function GetEmployed() {
            axios.get(`${url}/Employed/GetAllViatic`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var tableEmployed = $('#tableEmployed').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    data: null,
                                    className: "center",
                                    defaultContent: "<input data-toggle=\"tooltip\" type=\"checkbox\" data-placement=\"top\" name=\"checkbox\" id=\"selectName\"/>"
                                },
                                { data: 'identityCard' },
                                { data: 'name' },
                                { data: 'position' },
                                { data: 'departament' },
                            ],
                            aLengthMenu: [[5, 10, 25, 50, 100, -1], [5, 10, 25, 50, 100, "Todos"]],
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
                        $('#tableEmployed tbody').on('click', 'input', function () {
                            var action = this.id;
                            var data = tableEmployed.row($(this).parents('tr')).data();
                            if (action == 'selectName') {
                                axios.get(`${url}/Departament/GetID/${data.departament}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        DepartamentID = res.data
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
                                const IdConfirm = Employed.find(element => element == data.id)
                                const Position = Employed.indexOf(element => element == data.id)
                                if (IdConfirm == data.id) {
                                    axios.delete(`${url}/Viatic/Delete/${data.id}/${Code}`, {
                                        responseType: 'json'
                                    })
                                        .then(function (res) {
                                            Employed = arrayRemove(Employed, data.id)
                                            CategoryID.splice(Position, 1)
                                            IDS.splice(Position, 1)
                                            CostLunchA.splice(Position, 1)
                                            document.getElementById(data.id).remove(0)
                                        })
                                } else {
                                    EmployedID = 0
                                    EmployedID = data.id
                                    if (data.category == "" || data.category == null) {
                                        $("#modalCategory").modal();

                                    }
                                    else {
                                        axios.get(`${url}/CostLunch/GetName/${data.category}`, {
                                            responseType: 'json'
                                        })
                                            .then(function (res) {
                                                document.getElementById("Category").value = res.data
                                                openTr()
                                            })
                                    }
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

        function history(id) {
            axios.get(`${url}/ViaticHistory/GetCode/${id}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $('#historytable').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'code' },
                                { data: 'transmitter' },
                                { data: 'status' },
                                { data: 'receiver' },
                                { data: 'province' },
                                { data: 'dateUser' },
                                { data: 'user' },
                                { data: 'observations' },

                            ],
                            aLengthMenu: [[10, 25, 50, 100], [10, 25, 50, 100]],
                            "order": [[0, "desc"]],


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

        function saveSend() {

            //Espere unos segundos
            waiting()

            var Status = document.getElementById("Status").value
            var Departament = $("#DepartamentID option:selected").text()
            var DepartamentID = document.getElementById("DepartamentID").value
            var Observations = document.getElementById("SendObservations").value

            switch (true) {
                case Status == "" || DepartamentID == "" || Observations == "":
                    swal({
                        title: "Campo Vacío",
                        text: "Debe rellenar los Campos Vacíos para continuar",
                        icon: "warning",
                    });
                    break;
                default:
                    axios.get(`${url}/ViaticTracking/SaveSendTo/${Code}/${Departament}/${DepartamentID}/${Observations}/${localStorage.getItem("User")}/${Status}`, {
                    }).then(function (response) {
                        swal({
                            title: "Asignación Enviada",
                            icon: "success",
                            buttons: false,
                            timer: 3000,
                        });
                        refreshTable('table', `${url}/ViaticTracking/GetByDepartament/${localStorage.getItem("User")}`)
                        $("#modalSend").modal('hide');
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

            }
        }

        function edit() {

            //Espere unos segundos
            waiting()

            var Days = +document.getElementById("Days").value
            var IDate = document.getElementById("IDate").value
            var FDate = document.getElementById("FDate").value
            var IHour = document.getElementById("IDate").value
            var FHour = document.getElementById("IDate").value
            var InitialDate = document.getElementById("IDate").value
            var FinalDate = document.getElementById("FDate").value
            var InitialHour = document.getElementById("IHour").value
            var FinalHour = document.getElementById("FHour").value
            var Status = "En Proceso"
            var User = localStorage.getItem("User")
            var DateUser = new Date()
            var RDateUser = new Date()
            var ProvinceID = +document.getElementById("ProvinceID").value
            var Observations = document.getElementById("Observations").value
            var Extra = +document.getElementById("ViaticExtra").value
            var Province = $("#ProvinceID option:selected").text()

            switch (true) {
                case IDate == "" || FDate == "" || IHour == "" || FHour == "" || InitialDate == "" || FinalDate == "" || InitialHour == "" || FinalHour == "" || Status == "" || User == "" || DateUser == "" || RDateUser == "" || ProvinceID == "":
                    swal({
                        title: "Campo Vacío",
                        text: "Debe rellenar los Campos Vacíos para continuar",
                        icon: "warning",
                    });
                    break;
                default:
                    axios.post(`${url}/Viatic/ConfirmAll/${Code}`, {
                        InitialDate: InitialDate,
                        FinalDate: FinalDate,
                        EmployedID: Employed,
                    }).then(function (response) {
                        axios.get(`${url}/ViaticHistory/Date/${Code}`, {
                            responseType: 'json'
                        })
                            .then(function (res) {
                                var PDF = generatePDF(Code, res.data.slice(0, 10))
                                axios.put(`${url}/ViaticTracking/Put/${ID}`, {
                                    ID: ID,
                                    Status: Status,
                                    Observations: Observations,
                                    Code: Code,
                                    User: User,
                                    Province: Province,
                                    DateUser: DateUser,
                                    RDateUser: RDateUser,
                                    StatusMoney: StatusM,
                                    DepartamentID: DepartamentID,
                                    DocumentLocation: "DIRECCIÓN ADMINISTRATIVA"
                                }).then(function (response) {
                                    var amount = 1;
                                    for (var i = 0; i < Employed.length; i++) {
                                        axios.put(`${url}/Viatic/Put/${IDS[i]}/${i}`, {
                                            ID: IDS[i],
                                            Category: CategoryID[i],
                                            Days: Days,
                                            Breakfast: +document.getElementById(`breakfast${Employed[i]}`).innerHTML,
                                            Lunch: +document.getElementById(`lunch${Employed[i]}`).innerHTML,
                                            Dinner: +document.getElementById(`dinner${Employed[i]}`).innerHTML,
                                            Total: +document.getElementById(`total${Employed[i]}`).innerHTML,
                                            Extra: +Extra,
                                            Lodging: +document.getElementById(`lodging${Employed[i]}`).innerHTML,
                                            IDate: IDate,
                                            FDate: FDate,
                                            IHour: IHour,
                                            FHour: FHour,
                                            InitialDate: InitialDate,
                                            FinalDate: FinalDate,
                                            InitialHour: InitialHour,
                                            FinalHour: FinalHour,
                                            Status: Status,
                                            Observations: Observations,
                                            Code: +Code,
                                            User: User,
                                            DateUser: DateUser,
                                            RDateUser: RDateUser,
                                            ProvinceID: +ProvinceID,
                                            CostLunchID: +CostLunchA[i],
                                            EmployedID: +Employed[i],
                                            DepartamentID: DepartamentID,
                                            PDF: PDF
                                        }).then(function (response) {
                                            waiting()
                                            amount++
                                            if (Employed.length == amount || Employed.length == 1) {
                                                window.location.replace('/view/BNGS/VIATIC/CONTABILIDAD/List.html')
                                            }
                                        }).catch(function (error) {
                                            i = i - 1
                                            axios.post(`${url}/Viatic/Post`, {
                                                Category: CategoryID[i],
                                                Days: Days,
                                                Breakfast: +document.getElementById(`breakfast${Employed[i]}`).innerHTML,
                                                Lunch: +document.getElementById(`lunch${Employed[i]}`).innerHTML,
                                                Dinner: +document.getElementById(`dinner${Employed[i]}`).innerHTML,
                                                Total: +document.getElementById(`total${Employed[i]}`).innerHTML,
                                                Extra: +Extra,
                                                Lodging: +document.getElementById(`lodging${Employed[i]}`).innerHTML,
                                                IDate: IDate,
                                                FDate: FDate,
                                                IHour: IHour,
                                                FHour: FHour,
                                                InitialDate: InitialDate,
                                                FinalDate: FinalDate,
                                                InitialHour: InitialHour,
                                                FinalHour: FinalHour,
                                                Status: Status,
                                                Observations: Observations,
                                                Code: +Code,
                                                User: User,
                                                DateUser: DateUser,
                                                RDateUser: RDateUser,
                                                ProvinceID: +ProvinceID,
                                                CostLunchID: +CostLunchA[i],
                                                EmployedID: +Employed[i],
                                                DepartamentID: DepartamentID,
                                                PDF: PDF
                                            }).then(function (response) {
                                                waiting()
                                                amount++
                                                if (Employed.length == amount || Employed.length == 1) {
                                                    window.location.replace('/view/BNGS/VIATIC/CONTABILIDAD/List.html')
                                                }
                                            }).catch(function (error) {
                                                waiting()
                                            });
                                        });
                                    }
                                }).catch(function (error) {
                                    if (error.response) {
                                        swal({
                                            title: "Error de Connection",
                                            text: "Contactarse con Mesa de Ayuda",
                                            icon: "error",
                                        });
                                    }
                                });
                            })
                    }).catch(function (error) {
                        axios.get(`${url}/Employed/GetId/${error.response.data.employedID}`, {
                            responseType: 'json'
                        })
                            .then(function (res) {
                                swal({
                                    title: `El Empleado ${res.data.name} posee un Viatico en esta Fecha`,
                                    text: "Viatico " + error.response.data.code,
                                    icon: "warning",
                                });
                            });
                    });
                    break;

            }
        }

        function TableData(code) {
            Employed = []
            EmployedID = 0
            CategoryID = []
            CostLunchA = []
            IDS = []
            document.getElementById("tbody").innerHTML = ""
            axios.get(`${url}/ViaticHistory/LastUpdate/${code}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    $("#edition").modal();
                    axios.get(`${url}/ViaticTracking/GetStatusViatic/${code}`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            StatusM = res.data.statusMoney
                            $('#StatusMoney').selectpicker('refresh');

                            axios.get(`${url}/Viatic/GetEmployedByCode/${code}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    var Data = res.data
                                    for (var w = 0; w < Data.length; w++) {
                                        document.getElementById("Category").value = Data[w].costLunchID
                                        document.getElementById("ProvinceID").value = Data[w].provinceID
                                        document.getElementById("ViaticExtra").value = Data[w].extra
                                        document.getElementById("IHour").value = Data[w].initialHour
                                        document.getElementById("Days").value = Data[w].days
                                        document.getElementById("FHour").value = Data[w].finalHour
                                        document.getElementById("IDate").value = editionDate(Data[w].initialDate)
                                        document.getElementById("FDate").value = editionDate(Data[w].finalDate)
                                        document.getElementById("Observations").value = Data[w].observations
                                        $('#Category').selectpicker('refresh');
                                        $('#ProvinceID').selectpicker('refresh');
                                        EmployedID = Data[w].employedID
                                        CostLunchA.push(document.getElementById('Category').value)
                                        Employed.push(EmployedID)
                                        IDS.push(Data[w].id)
                                        CategoryID.push($("#Category option:selected").text())
                                        var n = -1
                                        axios.get(`${url}/CostLunch/GetId/${EmployedID}/${w}`, {
                                            responseType: 'json'
                                        })
                                            .then(function (res) {
                                                n++
                                                var Data1 = res.data
                                                var table = ""
                                                table += `<tr class="${CostLunchA[res.data.type]}" id="${Data1.employedId.id}"> <td class="deleteClass" id="delete${EmployedID}"><div style="text-align: center"><button data-toggle="tooltip" title="Detalles" data-placement="top" id="delete" class="btn btn-danger" onclick="deleteViatic('update',  ${Data[n].id})" >x</button></div>` +
                                                    "</td><td>" + Data1.employedId.identityCard +
                                                    "</td><td>" + Data1.employedId.name +
                                                    "</td><td>" + Data1.employedId.position +
                                                    "</td><td>" + CategoryID[res.data.type] +
                                                    "</td><td class=\"breakfast" + CostLunchA[res.data.type] + "\" id=\"breakfast" + Data1.employedId.id + "\" >" + Data[res.data.type].breakfast +
                                                    "</td><td class=\"lunch" + CostLunchA[res.data.type] + "\" id=\"lunch" + Data1.employedId.id + "\" >" + Data[res.data.type].lunch +
                                                    "</td><td class=\"dinner" + CostLunchA[res.data.type] + "\" id=\"dinner" + Data1.employedId.id + "\" >" + Data[res.data.type].dinner +
                                                    "</td><td class=\"lodging" + CostLunchA[res.data.type] + "\" id=\"lodging" + Data1.employedId.id + "\" >" + Data[res.data.type].lodging +
                                                    "</td><td class=\"total" + CostLunchA[res.data.type] + "\" id=\"total" + Data1.employedId.id + "\" >" + Data[res.data.type].total + "</td></tr>"
                                                document.getElementById('Category').value = ""
                                                $('#Category').selectpicker('refresh');
                                                document.getElementById("tbody").innerHTML = document.getElementById("tbody").innerHTML + table
                                                CalculateTotal()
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
                            if (error.response) {
                                swal({
                                    title: "Error de Connection",
                                    text: "Contactarse con Mesa de Ayuda",
                                    icon: "error",
                                });
                            }
                        });
                }).catch(function (error) {
                    if (error.response) {
                        swal({
                            title: "Viatico Recibido",
                            text: "No puede editar estos datos",
                            icon: "warning",
                        });
                    }
                });
        }



        document.getElementById('ProvinceID').addEventListener("change", function (event) {
            var select = document.getElementById("ProvinceID").value;
            if (select == 3 || select == 4 || select == 8 || select == 16) {
                document.getElementById('ViaticExtra').value = 5
                FinalizationDate()
            }
            else {
                document.getElementById('ViaticExtra').value = 0
                FinalizationDate()

            }
        });

        document.getElementById('Category').addEventListener("change", function (event) {
            openTr()
        });

        setTimeout(() => {
            var rows = document.getElementById("tbodyPrincipal").rows.length
            if (rows == 0) {
                GetAll()
            }
        }, 1000)


        break;
}