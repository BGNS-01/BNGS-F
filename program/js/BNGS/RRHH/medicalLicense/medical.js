switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()
        Employed()

        //Id para Edición Código
        var Id = 0;
        var EmployedID = 0;


        function Get() {
            //Request Get Datatable
            axios.get(`${url}/Medical/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var table = $('#table').DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,


                            //Columnas de las tablas
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'identityCard' },
                                { data: 'name' },
                                { data: 'departament' },
                                { data: 'days' },
                                { data: 'initial' },
                                { data: 'final' },
                                { data: 'user' },
                                { data: 'actualDate' },
                                { data: 'observations' },

                            ],

                            aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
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
                            },
                        })

                        // Al hace click en la fila
                        $('#table tbody').on('click', 'tr', function () {
                            var data = table.row(this).data();
                            Id = data.id
                            EmployedID = data.employedID


                            //Agregando valores a Inputs.
                            document.getElementById("Name").value = data.name
                            document.getElementById("Departament").value = data.departament
                            document.getElementById("Identity").value = data.identityCard
                            document.getElementById("InitialDate").value = editionDate(data.initial)
                            document.getElementById("FinalDate").value = data.final
                            document.getElementById("Observations").value = data.observations
                            document.getElementById("Days").value = data.days

                            //Mensaje Emergente de Datos Seleccionados
                            swal({
                                title: `Licencia Medica de ${data.name} seleccionado`,
                                icon: `success`,
                                buttons: false,
                                timer: 2000

                            })

                            //Inicio de la Pagina
                            window.scrollTo(0, 0)

                            //Cambiar Botón Guardar por Editar
                            document.getElementById("add").innerText = 'Editar'
                        });

                    }
                })
                .catch(function (error) {

                    //En caso de Error
                    if (error.response) {
                        swal({
                            title: "Error de Connection",
                            text: "Contactarse con Mesa de Ayuda",
                            icon: "error",
                        });
                    }
                });
        }

        /* Generar PDF */
        function generate() {

            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Timonth-Roman");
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
            var y = 20;
            doc.setLineWidth(2);
            doc.text(310, y = y + 30, "Listado de Licencias Médica");

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Timonth-Roman" },
                theme: 'grid',
                /* columnStyles: {
                      0: {
                            cellWidth: 80,
                      },
                      1: {
                            cellWidth: 200,
                      },
                      2: {
                            cellWidth: 100,
                      },
                      3: {
                            cellWidth: 70,
                      },
                      4: {
                            cellWidth: 50,
                      },
                      5: {
                            cellWidth: 70,
                      },
                      6: {
                            cellWidth: 90,
                      },
                      7: {
                            cellWidth: 60,
                      },
                }, */
                styles: {
                    minCellHeight: 5
                }
            })
            doc.save(`Listado de Licencias.pdf`);
        }

        function clean() {
            document.getElementById("Name").value = ""
            document.getElementById("Departament").value = ""
            document.getElementById("Identity").value = ""
            document.getElementById("InitialDate").value = ""
            document.getElementById("FinalDate").value = ""
            document.getElementById("Observations").value = ""
            document.getElementById("Days").value = ""
            Id = 0
            EmployedID = 0
            document.getElementById("add").innerText = 'Guardar'
        }

        function create() {

            //Espere unos segundos
            waiting()

            //Valores de los Inputs
            var InitialDate = document.getElementById("InitialDate").value;
            var FinalDate = document.getElementById("FinalDate").value;
            var Observations = document.getElementById("Observations").value;
            var Days = +document.getElementById("Days").value;
            if (Days == '' || InitialDate == '' || FinalDate == '' || Observations =='') {
                //Alerta de Guardar
                swal({
                    title: `Campos Incompletos`,
                    text: "Llene los campos para continuar",
                    icon: "warning",
                });

            } else {
                /* Crear Usuario */
                switch (Id, true) {
                    case Id == null || Id == 0:
                        axios.post(`${url}/Medical/Post`, {
                            Days: Days,
                            ActualDate: new Date(),
                            Initial: editionDate(InitialDate),
                            Final: FinalDate,
                            RealDate: new Date(),
                            InitialDate: new Date(InitialDate),
                            FinalDate:  new Date(editionDate(FinalDate)),
                            Observations: Observations,
                            User: localStorage.getItem("User"),
                            EmployedID: EmployedID,
                        }).then(function (response) {
                            //Refrescar Tabla
                            refreshTable('table', `${url}/Medical/GetAll`)

                            //Alerta de Guardar
                            swal({
                                title: "Licencia Guardada",
                                icon: "success",
                                buttons: false,
                                timer: 2000
                            });

                            //Function clean
                            clean()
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

                    /* Editar Registro */
                    case Id != null || Id != 0:
                        axios.put(`${url}/Medical/Put/${Id}`, {
                            ID: Id,
                            Days: Days,
                            ActualDate: new Date(),
                            Initial: editionDate(InitialDate),
                            Final: FinalDate,
                            RealDate: new Date(),
                            InitialDate: new Date(InitialDate),
                            FinalDate:  new Date(editionDate(FinalDate)),
                            Observations: Observations,
                            User: localStorage.getItem("User"),
                            EmployedID: EmployedID,
                        }).then(function (response) {
                            //Refrescar Tabla
                            refreshTable('table', `${url}/Medical/GetAll`)

                            //Alerta de Guardar
                            swal({
                                title: "Licencia Guardada",
                                icon: "success",
                                buttons: false,
                                timer: 2000
                            });

                            //Function clean
                            clean()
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
        }

        function select() {
            $("#modalEmployed").modal();
        }

        function Employed() {
            axios.get(`${url}/Employed/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var tableEmployed = $('#tableEmployed').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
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

                        // Al hace click en la fila
                        $('#tableEmployed tbody').on('click', 'tr', function () {
                            var data = tableEmployed.row(this).data();
                            EmployedID = data.id
                            document.getElementById("Identity").value = data.identityCard
                            document.getElementById("Departament").value = data.departament
                            document.getElementById("Name").value = data.name
                            $("#modalEmployed").modal('hide');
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

        function editionDate(date) {
            var elem = date.split('-')
            day = elem[0]
            month = elem[1]
            year = elem[2]
            return `${year}-${month}-${day}`
        }

        function CalculateDays() {
            axios.get(`${url}/Medical/CalculateDays/${document.getElementById("InitialDate").value}/${document.getElementById("Days").value}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById("FinalDate").value = res.data
                })
                .catch(function (error) {
                });
        }

        break;
}