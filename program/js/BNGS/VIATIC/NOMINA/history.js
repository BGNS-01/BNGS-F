switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:

        // Seguridad
        var Code = 0
        security()


        //Lista General
        function GetAll() {
            axios.get(`${url}/ViaticHistory/GetByDepartament/${localStorage.getItem("User")}`, {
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
                                {
                                    data: null,
                                    className: "center",
                                    defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"PDF\" data-placement=\"top\" id=\"PDF\" class=\"btn btn-danger\"><i class=\"bi bi-file-earmark-pdf\"></i></button></div>"
                                },
                                { data: 'code' },
                                { data: 'status' },
                                { data: 'identity' },
                                { data: 'name' },
                                { data: 'transmitter' },
                                { data: 'receiver' },
                                { data: 'province' },
                                { data: 'user' },
                                { data: 'dateUser' },
                                { data: 'departamentID' },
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
                                Code = data.code
                                axios.get(`${url}/ViaticHistory/SendTo/${data.code}/${localStorage.getItem("User")}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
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

                            ],
                            aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],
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

        function ListCategory(Id, get) {
            var select = document.getElementById(Id);
            axios.get(`${url}/${get}/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].position
                        var el = document.createElement("option");
                        el.textContent = opt;
                        el.value = data[i].id;
                        el.className = 'List'
                        select.appendChild(el);
                    }
                    $(`#${Id}`).selectpicker('refresh');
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
        
        setInterval(() => {
            refreshTable('table', `${url}/ViaticHistory/GetByDepartament/${localStorage.getItem("User")}`)
        }, 10000);
        break;
}