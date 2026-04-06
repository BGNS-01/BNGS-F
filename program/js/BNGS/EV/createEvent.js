switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var DateA = new Date()
        var departamentUser = ''
        var Id = 0
        security()
        departament()
        departamentList()

        function Get() {
            axios.get(`${url}/Events/GetDepartament/${departamentUser}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var table = $('#table').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'name' },
                                { data: 'departament' },
                                { data: 'dateEvents' },
                                { data: 'user' },
                                { data: 'dateUser' },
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
                        $('#table tbody').on('click', 'tr', function () {
                            var data = table.row(this).data();
                            Id = data.id
                            document.getElementById('Name').value = data.name
                            document.getElementById('Departament').value = data.departament
                            document.getElementById('DateEvents').value = data.dateEvents
                            document.getElementById('add').innerText = 'Editar'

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

        function departamentList() {
            var select = document.getElementById("Departament");
            axios.get(`${url}/Departament/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    removeOptions(select)
                    var data = res.data;
                    for (var i = 0; i < data.length; i++) {
                        var opt = data[i].name
                        var el = document.createElement("option");
                        el.textContent = opt;
                        el.value = opt;
                        select.appendChild(el);
                    }
                    document.getElementById("Departament").value = departamentUser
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

        function clean() {
            departamentList()
            document.getElementById('add').innerText = 'Guardar'
            Id = 0
            $('input[type="text"]').val('');
            $('input[type="date"]').val('');
            $('input[type="number"]').val('');
            $('select').val('');
        }

        function create() {
            var Name = document.getElementById('Name').value
            var Departament = document.getElementById('Departament').value
            var DateEvents = document.getElementById('DateEvents').value
            var User = localStorage.getItem('User')
            var DateUser = `${DateA.getFullYear()}-${DateA.getMonth() + 1}-${DateA.getDate()}`
            var RealDate = DateA;
            switch (true) {
                case Name == '' || Departament == '' || DateEvents == '':
                    swal({
                        title: "Valor Nulo",
                        text: "Los * señalados son campos obligatorios",
                        icon: "warning",
                    });
                    break;
                default:
                    switch (Id, true) {
                        case Id == null || Id == 0:
                            axios.get(`${url}/Events/GetConfirmation/${Name}`, {
                                responseType: 'json'
                            })
                                .then(function (res) {
                                    swal({
                                        title: "Este Evento ya existe",
                                        text: "Modifique el nombre del Evento",
                                        icon: "warning",
                                    });
                                })
                                .catch(function (error) {
                                    if (error.response) {
                                        axios.post(`${url}/Events/Post`, {
                                            Name: Name,
                                            Departament: Departament,
                                            User: User,
                                            DateUser: DateUser,
                                            RealDate: RealDate,
                                            DateEvents: DateEvents,
                                            RealDate: RealDate,
                                        }).then(function (response) {
                                            refreshTable('table', `${url}/Events/GetDepartament/${departamentUser}`)
                                            clean()
                                            swal({
                                                title: "Datos Agregados",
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
                                    }
                                });

                            break;

                        /* Editar Registro */
                        case Id != null || Id != 0:
                            axios.put(`${url}/Events/Put/${Id}`, {
                                ID: Id,
                                Name: Name,
                                Departament: Departament,
                                User: User,
                                DateUser: DateUser,
                                RealDate: RealDate,
                                DateEvents: DateEvents,
                                RealDate: RealDate,
                            }).then(function (response) {
                                refreshTable('table', `${url}/Events/GetDepartament/${departamentUser}`)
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
                            break;

                    }
                    break;
            }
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

        break;
}