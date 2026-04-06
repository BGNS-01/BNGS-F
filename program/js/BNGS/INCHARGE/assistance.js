switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()
        var Departament;
        var ID;

        function Get(Name) {
            Departament = Name
            confirmDepartament()
            axios.get(`${url}/Assistance/GetADepart/${Name}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var table = $('#table').DataTable({
                        //Agregando datos recibidos a aray data
                        data: res.data,

                        //Columnas de las tablas
                        columns: [
                            { data: 'id', "visible": false },
                            {
                                data: null,
                                className: "center",
                                defaultContent: "<div style=\"text-align: center\" id=\"entregadodiv\"><button data-toggle=\"tooltip\" title=\"Permiso\" data-placement=\"top\" id=\"permissions\" class=\"btn btn-outline-primary\">Justificación</button></div>"
                            },
                            { data: 'name' },
                            { data: 'departament' },
                            { data: 'identity' },
                            { data: 'dateEntry' },
                            { data: 'dateExit' },
                            { data: 'dateType' },
                            { data: 'note' },
                        ],

                        aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
                        "order": [[0, "desc"]],
                        /*  dom: 'Bfrtip',
                         buttons: [
                             {
                                 text: '<button class="btn btn-danger" onclick="generate()">PDF</button>'
                             }
                         ], */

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

                    $('#table tbody').on('click', 'button', function () {
                        var action = this.id;
                        var data = table.row($(this).parents('tr')).data();

                        if (action == 'permissions') {
                            ID = data.id
                            $('#modal').modal();
                            e.stopPropagation()
                        }
                    });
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

        function generate() {
            var table = $('#table').DataTable();
            table.columns([1]).visible(false);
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
            doc.text(350, y = y + 30, "Control de Asistencia");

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
            doc.save(`Control de Asistencia.pdf`);
            table.columns([1]).visible(true);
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
            var Note = document.getElementById('Note').value

            if (Note == "")
                swal({
                    title: "Campo vacío",
                    text: "Debe agregarel campo para guardar",
                    icon: "warning",
                });
            else
                axios.put(`${url}/Assistance/PutP/${ID}`, {
                    ID: ID,
                    Name: '',
                    Identity: '',
                    Departament: '',
                    Entry: new Date(),
                    Exit: new Date(),
                    DateEntry: new Date(),
                    DateExit: new Date(),
                    DateType: 'P',
                    EmployedsID: 0,
                    VacationID: 0,
                    Note: Note
                }).then(function (response) {
                    swal({
                        title: "Permiso Agregado",
                        icon: "success",
                        buttons: false,
                        timer: 3000
                    });
                    refreshTable('table', `${url}/Assistance/GetADepart/${Departament}`)
                    $('#modal').modal('hide');
                    Note = ""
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

        function viatic() {
            axios.get(`${url}/Register/GetDepartament/${localStorage.getItem('User')}`, {
            })
                .then(function (res) {
                    if (res.data == "DEPARTAMENTO CONTABILIDAD")
                        window.location.replace('/view/BNGS/VIATIC/CONTABILIDAD/List.html', '_blank')
                    if (res.data == "SECCIÓN DE NÓMINA")
                        window.location.replace('/view/BNGS/VIATIC/NOMINA/Report.html', '_blank')
                    else
                        window.location.replace('/view/BNGS/VIATIC/List.html', '_blank')
                })
        }

        document.getElementById('Type').addEventListener("change", function (event) {
            $('#table').empty();
            $('#table').DataTable().destroy();
            Get(document.getElementById("Type").value)
        });

        function confirmDepartament() {
            if (Departament == "DIRECCIÓN TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN") {
                document.getElementById("DepartamentDIV").hidden = false
            }
        }
        setInterval(() => {
            refreshTable('table', `${url}/Assistance/GetADepart/${Departament}`)
        }, 10000);
        break;
}