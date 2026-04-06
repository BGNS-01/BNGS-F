switch (user) {
    case user = null:
        window.location.replace('index.html')
        break;
    default:

        //Security Document 
        security()
        var Id = 0

        //General List
        function getList() {

            //Request Get Datatable
            axios.get(`${url}/Correspondence/GetServices`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $(document).ready(function () {
                            document.getElementById('NameR').innerHTML = `Rastreo de ${res.data[0].no}`
                            document.getElementById('HeadlineR').innerHTML = `Titular : ${res.data[0].headline}`
                            //Table
                            var table = $('#table').DataTable({
                                //Agregando datos recibidos a aray data
                                data: res.data,
                                //Columnas de las tablas
                                columns: [
                                    { data: 'id', "visible": false },
                                    {
                                        data: null,
                                        className: "center",
                                        defaultContent: "<div style=\"text-align: center\" id=\"entregadodiv\"><button data-toggle=\"tooltip\" title=\"Entregado\" data-placement=\"top\" id=\"entregateB\" class=\"btn btn-outline-danger\">Entregar</button></div>"
                                    },
                                    { data: 'state' },
                                    { data: 'no' },
                                    { data: 'codeDG' },
                                    { data: 'dateCorr' },
                                    { data: 'dateCom' },
                                    { data: 'dateFina' },
                                    { data: 'representative' },
                                    { data: 'headline' },
                                    { data: 'identity' },
                                    { data: 'subject' },
                                    { data: 'documentLocation' },
                                    { data: 'addressedTo' },
                                    { data: 'annexed' },
                                    { data: 'observations' },
                                    { data: 'user' },
                                    { data: 'category' },

                                ],
                                "order": [[0, "desc"]],
                                aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],

                                //Cambiando el Lenguaje por defecto a Español
                                language: {
                                    "sProcessing": "Procesando...",
                                    "sLengthMenu": "Mostrar _MENU_ registros",
                                    "sZeroRecords": "No se encontraron resultados",
                                    "sEmptyTable": "Ningún dato disponible en esta tabla",
                                    "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                                    "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
                                    "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                                    "sInfoPostFix": "",
                                    "sSearch": "Buscar:",
                                    "sUrl": "",
                                    "sInfoThousands": ",",
                                    "sLoadingRecords": "Cargando...",
                                    "oPaginate": {
                                        "sFirst": "Primero",
                                        "sLast": "Último",
                                        "sNext": "Siguiente",
                                        "sPrevious": "Anterior"
                                    },
                                    "oAria": {
                                        "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                        "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                    }
                                }
                            })

                            // Click the row
                            $('#table tbody').on('click', 'tr', function () {
                                var data = table.row(this).data();
                                $('#trackingtable').DataTable().destroy();
                                tracking(data.no)
                                $('#modalTracking').modal();
                                listConfirm()
                                e.stopPropagation()
                            });

                            // Click the buttons
                            $('#table tbody').on('click', 'button', function () {
                                var action = this.id;
                                var data = table.row($(this).parents('tr')).data();

                                //Click button Entregado
                                if (action == 'entregateB') {
                                    if (data.state == "Concluído" && data.category == "Finalizado") {
                                        listConfirm()
                                        if (data.idService == 4) {
                                            Id = data.id
                                            $('#modalEntregate').modal();
                                        } else {
                                            swal({
                                                title: "Solo Cartas de Saldo",
                                                text: "No puede entregar mas documentos",
                                                icon: "warning",
                                                buttons: false,
                                                timer: 3000
                                            });
                                        }
                                    } else {
                                        listConfirm()
                                        swal({
                                            title: "Documento en Proceso",
                                            text: "No puede entregar un Documento que está en Proceso",
                                            icon: "warning",
                                            buttons: false,
                                            timer: 3000
                                        });
                                    }
                                    e.stopPropagation()
                                }
                            });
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

        //Listado de Rastreo
        function tracking(id) {
            axios.get(`${url}/Trackings/GetIdList/${id}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        document.getElementById('NameR').innerHTML = `Rastreo de ${res.data[0].no}`
                        document.getElementById('HeadlineR').innerHTML = `Titular : ${res.data[0].headline}`
                        var table = $('#trackingtable').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'documentLocation' },
                                { data: 'state' },
                                { data: 'addressedTo' },
                                { data: 'subject' },
                                { data: 'dateCorr' },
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
                                "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                                "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
                                "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                                "sInfoPostFix": "",
                                "sSearch": "Buscar:",
                                "sUrl": "",
                                "sInfoThousands": ",",
                                "sLoadingRecords": "Cargando...",
                                "oPaginate": {
                                    "sFirst": "Primero",
                                    "sLast": "Último",
                                    "sNext": "Siguiente",
                                    "sPrevious": "Anterior"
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

        // List Confirm
        function listConfirm() {
            if (document.getElementById('TypeDocument').value == "Sin Entregar") {
                document.getElementById('TitleDocument').innerHTML = 'Documentos Sin Entregar'
                var table = $('#table').DataTable();
                table.columns([1]).visible(true);
                refreshTable('table', `${url}/Correspondence/GetServices`)
            }
            else if (document.getElementById('TypeDocument').value == "Entregado") {
                document.getElementById('TitleDocument').innerHTML = 'Documentos Entregados'
                var table = $('#table').DataTable();
                table.columns([0, 1]).visible(false, false);
                refreshTable('table', `${url}/Correspondence/GetEntregate`)
            }
        }

        // Refrescar Tabla
        function refreshTable(tableId, urlData) {
            $.getJSON(urlData, null, function (json) {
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

        //Enviar Documento
        function sendDocument() {
            if (document.getElementById('Deliver').value == '') {
                swal({
                    title: "Campos Vacíos",
                    text: "Debes llenar los campos para continuar",
                    icon: "warning"
                });
            } else {
                axios.put(`${url}/Correspondence/PutEntregate/${Id}/${localStorage.getItem('User')}/${document.getElementById('Deliver').value}`, {
                    DocumentLocation: localStorage.getItem('DP'),
                    AddressedTo: 'SERVICIO AL CLIENTE',
                }).then(function (response) {
                    axios.post(`${url}/CorrespondenceTracking/Post`, {
                        No: +response.data.no,
                        DateCorrespondence: response.data.dateCorrespondence,
                        DateComunication: response.data.dateComunication,
                        DateCorr: response.data.dateCorr,
                        DateCom: response.data.dateCom,
                        Representative: response.data.representative,
                        Headline: response.data.headline,
                        Identity: response.data.identity,
                        Subject: response.data.subject,
                        Annexed: response.data.annexed,
                        Observations: response.data.observations,
                        User: localStorage.getItem('User'),
                        SpecificUser: 'GENERAL',
                        State: `Entregado a ${document.getElementById('Deliver').value}`,
                        TypeDocument: 'SALIDA',
                        Category: 'Finalizado',
                        DocumentLocation: 'SERVICIO AL CLIENTE',
                        AddressedTo: 'FINALIZACIÓN DEL PROCESO',
                        Requirements: response.data.requirements,
                        DateFinalization: response.data.dateFinalization,
                        DateFina: response.data.dateFina,
                        IdService: response.data.idService,
                        CodeDG: response.data.codeDG,
                        IdCorrespondence: +response.data.id
                    }).then(function (response) {
                        axios.post(`${url}/Trackings/Post`, {
                            No: +response.data.no,
                            DateCorrespondence: response.data.dateCorrespondence,
                            DateComunication: response.data.dateComunication,
                            DateCorr: response.data.dateCorr,
                            DateCom: response.data.dateCom,
                            Representative: response.data.representative,
                            Headline: response.data.headline,
                            Identity: response.data.identity,
                            Subject: response.data.subject,
                            Annexed: response.data.annexed,
                            Observations: response.data.observations,
                            User: localStorage.getItem('User'),
                            SpecificUser: 'GENERAL',
                            State: `Entregado a ${document.getElementById('Deliver').value}`,
                            TypeDocument: 'SALIDA',
                            Category: 'Finalizado',
                            DocumentLocation: 'SERVICIO AL CLIENTE',
                            AddressedTo: 'FINALIZACIÓN DEL PROCESO',
                            Requirements: response.data.requirements,
                            DateFinalization: response.data.dateFinalization,
                            DateFina: response.data.dateFina,
                            IdService: response.data.idService,
                            CodeDG: response.data.codeDG,
                            IdCorrespondence: +response.data.id
                        }).then(function (response) {
                            $('#modalEntregate').modal('hide');
                            listConfirm()
                            swal({
                                title: "Entregado ",
                                test: "El Documento ha sido entregado ",
                                icon: "success",
                                buttons: false,
                                timer: 2000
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
            }
        }

        //Change TipoDocumento
        document.getElementById('TypeDocument').addEventListener("change", function (event) {
            listConfirm()
        });

        //Interval Time
        setInterval(() => {
            listConfirm()
        }, 10000);

        break;
}