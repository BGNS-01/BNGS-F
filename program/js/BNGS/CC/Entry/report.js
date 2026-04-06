switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:

        List('Departament', "Departament")
        security2()

        function Get() {
            //Request Get Datatable
            axios.get(`${url}/ComunicationTrackings/Send/${localStorage.getItem("User")}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $(document).ready(function () {
                            var table = $('#table').DataTable({
                                //Agregando datos recibidos a aray data
                                data: res.data,
                                //Columnas de las tablas
                                columns: [
                                    { data: 'id', "visible": false },
                                    {
                                        data: null,
                                        className: "center",
                                        defaultContent: "<button data-toggle=\"tooltip\" title=\"Historial\" data-placement=\"top\" id=\"output\" class=\"btn btn-dark\"><i class=\"bi bi-card-list\"></i></button>"
                                    },
                                    { data: 'no' },
                                    { data: 'codeDG' },
                                    { data: 'checkout' },
                                    { data: 'documentLocation' },
                                    { data: 'addressedTo' },
                                    { data: 'user' },
                                    { data: 'subject' },
                                    { data: 'dateC' },
                                    { data: 'state' },
                                    { data: 'category' },
                                    { data: 'typeInput' },
                                    { data: 'observations' },
                                ],
                                "order": [[0, "desc"]],
                                aLengthMenu: [[-1], [-1]],
                                //Cambiando el Lenguaje por defecto a Español
                                language: {
                                    "sProcessing": "Procesando...",
                                    "sLengthMenu": "",
                                    "sZeroRecords": "No se encontraron resultados",
                                    "sEmptyTable": "Ningún dato disponible en esta tabla",
                                    "sInfo": "_START_ - _END_ de _TOTAL_",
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
                            $('#table tbody').on('click', 'tr', function () {
                                var data = table.row(this).data();
                                window.location.replace(`./View.html?${data.id}`)
                                e.stopPropagation()
                            });

                            // Al hacer click en uno de los botones
                            $('#table tbody').on('click', 'button', function () {
                                var action = this.id;
                                var data = table.row($(this).parents('tr')).data();
                                if (action == 'output') {
                                    $('#trackingtable').DataTable().destroy();
                                    tracking(data.comunicationID)
                                    $('#modalTracking').modal();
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

        function search() {
            waiting()

            var DateI = document.getElementById('DateI').value
            var DateF = document.getElementById('DateF').value

            switch (DateI, DateF, true) {
                case DateI == '' && DateF == '':
                    swal({
                        title: "Campos Vacios",
                        text: "Debe llenar ambos campos",
                        icon: "warning",
                        timer: 2000
                    });
                    break;
                case DateI == '' && DateF != '':
                    waiting()
                    refreshTable('table', `${url}/ComunicationTrackings/GetRank/null/${DateF}/${localStorage.getItem("User")}`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
                case DateI != '' && DateF == '':
                    waiting()
                    refreshTable('table', `${url}/ComunicationTrackings/GetRank/${DateI}/null/${localStorage.getItem("User")}`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
                default:
                    waiting()
                    refreshTable('table', `${url}/ComunicationTrackings/GetRank/${DateI}/${DateF}/${localStorage.getItem("User")}`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
            }
        }

        function generate() {
            var table = $('#table').DataTable();
            table.columns([1,3,4,10,11,13]).visible(false);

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
            doc.text(340, y = y + 30, "Control de Datos");

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: {
                    fontSize: 8,
                    font: "Times-Roman",
                },
                theme: 'grid',

                headStyles: {
                    halign: 'center'
                },
                styles: {
                    minCellHeight: 5
                }
            })
            window.open(doc.output('bloburl'))
            table.columns([1,3,4,10,11,13]).visible(true);
        }

        setInterval(() => {
            GetReceived()
            GetDespacho()
        }, 30000);
        break;
}