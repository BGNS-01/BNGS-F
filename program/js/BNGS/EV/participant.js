switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var DateA = new Date()
        var ArrayValues = [];
        var departamentUser = ''
        var NameAll = []
        var Id = 0
        participant()

        setInterval(() => {
            if (document.getElementById('NameEvents').value == '') {
                refreshTable('table', `${url}/AssistanceE/GetAll`)

            } else {
                refreshTable('table', `${url}/AssistanceE/GetEvents/${NameEvents.value}`)
            }
        }, 100000);

        function Get() {
            axios.get(`${url}/AssistanceE/GetAll`, {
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
                                {
                                    data: null,
                                    className: "center",
                                    defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Detalles\" data-placement=\"top\" id=\"delete\" class=\"btn btn-danger\">x</button></div>"
                                },
                                { data: 'name' },
                                { data: 'identity' },
                                { data: 'address' },
                                { data: 'departament' },
                                { data: 'telephone' },
                                { data: 'email' },
                                { data: 'input' },
                                { data: 'output' },
                                { data: 'assistance' },
                                { data: 'user' },
                                { data: 'date' },
                            ],
                            dom: 'Bfrtip',
                            buttons: [
                                {
                                    text: '<button class="btn btn-danger" onclick="pdf()">PDF</button>'
                                }
                            ],
                            aLengthMenu: [[-1], []],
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
                        $('#table tbody').on('click', 'tr', function () {
                            var data = table.row(this).data();
                            if (data.input != '' || data.output != '') {
                                swal({
                                    title: `No puede editar este Participante`,
                                    text: `${data.name} ya ha participado del evento`,
                                    icon: "warning",
                                });
                            } else {
                                Id = data.id
                                document.getElementById('Name').value = data.name
                                console.log(document.getElementById('Departament').value, data.departament)
                                document.getElementById('Departament').value = data.departament
                                $(`#Departament`).selectpicker('refresh');
                                document.getElementById('Identity').value = data.identity
                                document.getElementById('Address').value = data.address
                                document.getElementById('Telephone').value = data.telephone
                                document.getElementById('Email').value = data.email
                                document.getElementById('add').innerText = 'Editar'
                                document.getElementById('AddEmployedEdition').hidden = true
                                $("#modalAdd").modal();

                            }
                            e.stopPropagation()
                        });

                        $('#table tbody').on('click', 'button', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();
                            if (action == 'delete') {
                                if (data.input != '' || data.output != '' || data.assistance == 'PRESENTE') {
                                    swal({
                                        title: `No puede eliminar este Participante`,
                                        text: `${data.name} ya ha participado del evento`,
                                        icon: "warning",
                                    });
                                } else {
                                    axios.delete(`${url}/AssistanceE/Delete/${data.id}`, {
                                    }).then(function (response) {
                                        clean()
                                        refreshTable('table', `${url}/AssistanceE/GetEvents/${NameEvents.value}`)
                                        swal({
                                            title: "Participante Eliminado",
                                            icon: "warning"
                                        });
                                    }).catch(function (error) {
                                        if (error.response) {
                                            swal({
                                                title: `Evento ya realizado no puede eliminar participantes`,
                                                icon: "warning",
                                            });
                                        }
                                    });

                                }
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

        function pdf() {
            var table = $('#table').DataTable();
            table.columns([0, 10, 11]).visible(false);
            var Name = confirmName('NameEvents')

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
            doc.text(110, y = y + 30, Name);

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Timonth-Roman" },
                theme: 'grid',
                columnStyles: {
                    0: {
                        cellWidth: 130,
                    },
                    1: {
                        cellWidth: 80,
                    },
                    2: {
                        cellWidth: 100,
                    },
                    3: {
                        cellWidth: 100,
                    },
                    4: {
                        cellWidth: 70,
                    },
                    5: {
                        cellWidth: 60,
                    },
                    6: {
                        cellWidth: 50,
                    },
                    7: {
                        cellWidth: 50,
                    },
                    80: {
                        cellWidth: 70,
                    },
                },
                styles: {
                    minCellHeight: 5
                }
            })
            doc.save(`${Name}`);
            table.columns([0, 10, 11]).visible(true);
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
            Id = 0
            $('input[type="text"]').val('');
            $('input[type="date"]').val('');
            $('input[type="number"]').val('');
            ArrayValues = []
            $('#modalEmployed').modal('hide');
            $('#modalAdd').modal('hide');
            document.getElementById('data').innerHTML = ''
            var ele = document.getElementsByName('checkbox');
            for (var i = 0; i < ele.length; i++) {
                if (ele[i].type == 'checkbox')
                    ele[i].checked = false;
                ArrayValues = []
            }
            //$('select').val('');
        }

        function create() {
            document.getElementById('add').innerText = 'Guardar'
            document.getElementById('AddEmployedEdition').hidden = false
            $('#modalEmployed').modal('hide');
            $("#modalAdd").modal();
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

        function confirmName(Data) {
            var x = document.getElementById(Data);
            var i = x.selectedIndex;
            return x.options[i].text
        }

        function Employed() {
            //Request Get Datatable
            axios.get(`${url}/Employed/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var tablere = $('#tableEmployed').DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    data: null,
                                    className: "center",
                                    defaultContent: "<input data-toggle=\"tooltip\" type=\"checkbox\" data-placement=\"top\" name=\"checkbox\" id=\"selectName\"/>"
                                },
                                { data: 'name' },
                                { data: 'identityCard' },
                                { data: 'address' },
                                { data: 'departament' },
                                { data: 'phone' },
                                { data: 'email' },
                            ],
                            aLengthMenu: [[03], ['todos los']],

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
                        $('#tableEmployed tbody').on('click', 'input', function () {
                            var action = this.id;
                            var data = tablere.row($(this).parents('tr')).data();
                            var EmployedData = document.getElementById('data')
                            if (action == 'selectName') {
                                const IdConfirm = ArrayValues.find(element => element == data.id)
                                if (IdConfirm == data.id) {
                                    ArrayValues = arrayRemove(ArrayValues, data.id)
                                    NameAll = arrayRemove(NameAll, data.name)
                                    EmployedData.innerHTML = NameAll
                                    EmployedData.innerHTML = EmployedData.innerHTML.replaceAll(',', '<br/>')
                                } else {
                                    ArrayValues.push(data.id)
                                    NameAll.push(data.name)
                                    EmployedData.innerHTML = NameAll
                                    var Change = EmployedData.innerHTML.replaceAll(',', '<br/>')
                                    EmployedData.innerHTML = Change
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

        function EmployedModal() {
            $("#modalAdd").modal('hide');
            $('#modalEmployed').modal();
        }

        function arrayRemove(arr, value) {
            return arr.filter(function (ele) {
                return ele != value;
            });
        }

        function departamentsList() {
            var select = document.getElementById('Departament');
            axios.get(`${url}/Departament/GetAll`, {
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
                    $('select').selectpicker('refresh');
                    $('Departament').selectpicker('refresh');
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
            var EventID = document.getElementById('NameEvents').value
            var Name = document.getElementById('Name').value
            var Departament = document.getElementById('Departament').value
            var Identity = document.getElementById('Identity').value
            var Address = document.getElementById('Address').value
            var Telephone = document.getElementById('Telephone').value
            var Email = document.getElementById('Email').value
            var User = localStorage.getItem('User')
            var DateR = new Date()

            switch (true) {
                case EventID == '':
                    swal({
                        title: "Seleccione el Evento Primero",
                        icon: "warning",
                    });
                    break;
                default:
                    switch (Id, true) {
                        case Id == null || Id == 0:
                            if (ArrayValues.length != 0) {
                                for (var i = 0; i < ArrayValues.length; i++) {
                                    axios.post(`${url}/AssistanceE/Post/${ArrayValues[i]}`, {
                                        Name: Name,
                                        Identity: Identity,
                                        Address: Address,
                                        Departament: Departament,
                                        Date: DateR,
                                        Telephone: Telephone,
                                        Email: Email,
                                        Input: '',
                                        Output: '',
                                        Assistance: 'AUSENTE',
                                        User: User,
                                        EventID: +EventID
                                    }).then(function (response) {
                                        refreshTable('table', `${url}/AssistanceE/GetEvents/${NameEvents.value}`)
                                        swal({
                                            title: "Participantes Agregados",
                                            icon: "success",
                                            buttons: false,
                                            timer: 3000
                                        });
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

                                }
                            }
                            else {
                                switch (true) {
                                    case Name == '' || Identity == '':
                                        swal({
                                            title: "Valor Nulo",
                                            text: "Los * señalados son campos obligatorios",
                                            icon: "warning",
                                        });
                                        break;
                                    default:
                                        axios.post(`${url}/AssistanceE/Post/0`, {
                                            Name: Name,
                                            Identity: Identity,
                                            Address: Address,
                                            Departament: Departament,
                                            Date: DateR,
                                            Telephone: Telephone,
                                            Email: Email,
                                            Input: '',
                                            Output: '',
                                            Assistance: 'AUSENTE',
                                            User: User,
                                            EventID: +EventID
                                        }).then(function (response) {
                                            clean()
                                            swal({
                                                title: "Participantes Agregados",
                                                icon: "success",
                                                buttons: false,
                                                timer: 3000
                                            });
                                            refreshTable('table', `${url}/AssistanceE/GetEvents/${NameEvents.value}`)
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
                            break;
                        /* Editar */
                        case Id != null || Id != 0:
                            axios.put(`${url}/AssistanceE/Put/${Id}`, {
                                ID: Id,
                                Name: Name,
                                Identity: Identity,
                                Address: Address,
                                Departament: Departament,
                                Date: DateR,
                                Telephone: Telephone,
                                Email: Email,
                                Input: '',
                                Output: '',
                                Assistance: 'AUSENTE',
                                User: User,
                                EventID: +EventID
                            }).then(function (response) {
                                refreshTable('table', `${url}/AssistanceE/GetEvents/${NameEvents.value}`)
                                swal({
                                    title: "Participantes Agregados",
                                    icon: "success",
                                    buttons: false,
                                    timer: 3000
                                });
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
                    break;
            }
        }

        function link() {
            switch (true) {
                case document.getElementById('NameEvents').value == '':
                    swal({
                        title: "Seleccione el Evento Primero",
                        icon: "warning",
                    });
                    break;
                default:
                    var link = window.location.href
                    link = link.replace('Participant', 'InscriptionParticipant')
                    swal({
                        title: `El link de inscripción es`,
                        text: `${link}?${document.getElementById('NameEvents').value}`,
                        icon: "success"
                    });
                    break;
            }
        }

        document.getElementById('NameEvents').addEventListener("change", function (event) {
            var NameEvents = document.getElementById('NameEvents')
            document.getElementById('Title').innerHTML = `Listado del Evento: ${confirmName('NameEvents')}`
            refreshTable('table', `${url}/AssistanceE/GetEvents/${NameEvents.value}`)
        });

        function identity() {
            var identity = document.getElementById('Identity').value
            switch (true) {
                case identity.length < 11:
                    break;
                case identity.length == 11:
                    document.getElementById('Identity').value = [identity.slice(0, 3), '-', identity.slice(3, 10), '-', identity.slice(10, 11)].join('')
                    break;
                case identity.length == 13:
                    break;
            }
        }
        break;
}