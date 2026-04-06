switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var DateA = new Date()
        var departamentUser = ''
        var Id = 0
        participant()

        function Get() {
            axios.get(`${url}/AssistanceE/GetAll`, {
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
                                { data: 'identity' },
                                { data: 'address' },
                                { data: 'telephone' },
                                { data: 'email' },
                                { data: 'departament' },
                                { data: 'input' },
                                { data: 'output' },
                                { data: 'assistance' }
                            ],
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

        function eventsList() {
            var select = document.getElementById("NameEvents");
            axios.get(`${url}/Register/GetDepartament/${localStorage.getItem('User')}`, {
            })
                .then(function (res) {
                    if (res.status == 200) {
                        departamentUser = res.data
                        axios.get(`${url}/Events/GetEventsName/${departamentUser}`, {
                            responseType: 'json'
                        })
                            .then(function (res) {
                                var data = res.data;
                                for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].name
                                    var el = document.createElement("option");
                                    el.textContent = opt;
                                    el.value = data[i].id;
                                    select.appendChild(el);
                                }
                                document.getElementById("NameEvents").value = departamentUser
                                $(`#NameEvents`).selectpicker('refresh');
                            })
                            .catch(function (error) {
                                if (error.response) {
                                    swal({
                                        title: "Debe Crear un Evento Primero",
                                        icon: "error",
                                    });
                                }
                            });
                    }
                })


        }

        function clean() {
            document.getElementById('Identity').value = ''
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

        function save() {
            var EventID = document.getElementById('NameEvents').value
            var Identity = document.getElementById('Identity').value

            if (Identity.length != 13) {
                Identity = [Identity.slice(0, 3), '-', Identity.slice(3, 10), '-', Identity.slice(10, 11)].join('')
            }
            axios.put(`${url}/AssistanceE/PutAssistance/${Identity}`, {
                Name: '',
                Identity: Identity,
                Address: '',
                Departament: '',
                Date: '',
                Date: '',
                Input: '',
                Output: '',
                Assistance: 'PRESENTE',
                User: '',
                EventID: +EventID
            }).then(function (response) {
                refreshTable('table', `${url}/AssistanceE/GetEvents/${NameEvents.value}`)
                swal({
                    title: "Asistencia Guardada",
                    icon: "success",
                    buttons: false,
                    timer: 3000
                });
                clean()
            }).catch(function (error) {
                if (error.response) {
                    swal({
                        title: "Este Participante no fue agregado",
                        icon: "warning",
                        buttons: false,
                        timer: 3000
                    });
                    clean()
                }
            });

        }


        function generate() {

            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Times-Roman");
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
            doc.text(350, y = y + 30, document.getElementById('NameEvents').value);

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Times-Roman" },
                theme: 'grid',

                headStyles: {
                    halign: 'center'
                },
                styles: {
                    minCellHeight: 5
                }
            })
            doc.save(`${document.getElementById('NameEvents').value}.pdf`);
        }

        document.getElementById('NameEvents').addEventListener("change", function (event) {
            var NameEvents = document.getElementById('NameEvents')
            refreshTable('table', `${url}/AssistanceE/GetEvents/${NameEvents.value}`)
            $("#Identity").focus();
        });

        document.getElementById('Identity').addEventListener("keyup", function (event) {
            if (event.keyCode === 13) {
                event.preventDefault();
                if (document.getElementById('NameEvents').value == '' || document.getElementById('Identity').value == '') {
                    swal({
                        title: "Seleccione un Evento para continuar",
                        icon: "error",
                    });
                } else {
                    save()
                }
            }
        });
        break;
}