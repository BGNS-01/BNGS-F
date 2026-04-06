switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Employed = []
        var EmployedID = 0
        var Cost
        var DepartamentID = 0
        var CategoryID = []
        var CostLunchA = []

        register()
        costLunch()

        function Get() {
            axios.get(`${url}/Employed/GetAllViatic`, {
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
                        $('#table tbody').on('click', 'input', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();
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
                                    Employed = arrayRemove(Employed, data.id)
                                    CategoryID.splice(Position, 1)
                                    CostLunchA.splice(Position, 1)
                                    document.getElementById(data.id).remove(0)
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

        function save() {

            //Espere unos segundos
            waiting()

            var Code = 0
            var Days = +document.getElementById("Days").value
            var Extra = 0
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

                    axios.get(`${url}/Viatic/LastCode`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            axios.post(`${url}/Viatic/ConfirmAll/${res.data}`, {
                                InitialDate: InitialDate,
                                FinalDate: FinalDate,
                                EmployedID: Employed,
                            }).then(function (response) {
                                Code = res.data
                                var PDF = generatePDF(Code, formatDateToString(DateUser))
                                axios.post(`${url}/ViaticTracking/Post`, {
                                    Status: Status,
                                    Observations: Observations,
                                    Code: Code,
                                    User: User,
                                    Province: Province,
                                    DateUser: DateUser,
                                    RDateUser: RDateUser,
                                    StatusMoney:"Pendiente",
                                    DepartamentID: DepartamentID
                                }).then(function (response) {
                                    var amount = 1;
                                    if (Employed.length == amount || Employed.length == 1 || amount > Employed.length) {
                                        window.location.replace('/view/BNGS/VIATIC/CONTABILIDAD/List.html')
                                    }
                                    for (var i = 0; i < Employed.length; i++) {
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
                                            if (Employed.length == amount || Employed.length == 1 || amount > Employed.length) {
                                                window.location.replace('/view/BNGS/VIATIC/CONTABILIDAD/List.html')
                                            }
                                        }).catch(function (error) {
                                            waiting()
                                            amount++
                                            if (Employed.length == amount || Employed.length == 1 || amount > Employed.length) {
                                                window.location.replace('/view/BNGS/VIATIC/CONTABILIDAD/List.html')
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
                        })
                    break;

            }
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


        break;
}