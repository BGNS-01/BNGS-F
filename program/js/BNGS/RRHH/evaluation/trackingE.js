switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Departament = ""
        var result = 0
        var Year = new Date().getFullYear()
        security()

        function GetAll() {
            axios.get(`${url}/EvaluationTracking/Tracking/${Year - 1}/${Year}/${Departament}/${localStorage.getItem("User")}`, {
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
                                    data: 'type',
                                    render: function b(data) {
                                        return '<div style="text-align: center"><button data-toggle="tootip" data-placement= "top" id="pdf" class="btn btn-danger"><i class="bi bi-file-pdf"></i></button></div>'
                                    }
                                },
                                {
                                    data: 'year',
                                    render: function b(data) {
                                        return '<h6 class="mb-0 fs--1">' + data + '</h6>'
                                    }
                                },
                                { data: 'name' },
                                { data: 'departament' },
                                { data: 'position' },
                                {
                                    data: 'status',
                                    render: function b(data) {
                                        if (data == 'Pendiente')
                                            return '<span class="badge badge-warning">' + data + '</span>'
                                        if (data == 'Recibido')
                                            return '<span class="badge badge-primary">' + data + '</span>'
                                        if (data == 'Enviado' || data == 'Completado')
                                            return '<span class="badge badge-success">' + data + '</span>'
                                        if (data == 'Sin Datos')
                                            return '<span class="badge badge-danger">' + data + '</span>'
                                    }
                                }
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

                        $('#table tbody').on('click', 'button', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();

                            if (action == 'update') {
                                designAlert(data)
                            }

                            if (action == 'pdf') {
                                pdf(data)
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

        function search() {

            waiting()

            var DateI = document.getElementById('YearStart').value
            var DateF = document.getElementById('YearFinalization').value

            switch (DateI, DateF, true) {
                case DateI == '' || DateF == '':
                    swal({
                        title: "Campos Vacios",
                        text: "Debe llenar ambos campos",
                        icon: "warning",
                        timer: 2000
                    });
                    break;
                default:
                    swal({
                        icon: `success`,
                        buttons: false,
                        timer: 2000
                    })
                    refreshTable('table', `${url}/EvaluationTracking/Tracking/${DateI}/${DateF}/${Departament}/${localStorage.getItem("User")}`)
                    refreshTable('table', `${url}/EvaluationTracking/Tracking/${DateI}/${DateF}/${Departament}/${localStorage.getItem("User")}`)
                    refreshTable('table', `${url}/EvaluationTracking/Tracking/${DateI}/${DateF}/${Departament}/${localStorage.getItem("User")}`)


                    break;
            }


        }

        function generate() {

            var table = $('#table').DataTable();
            table.columns([0]).visible(false);
            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Times-Roman");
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
            doc.setFontType('bold')
            doc.text(310, y = y + 30, "Evaluación de Desempeño");
            doc.autoTable({
                html: '#table',
                startY: 70,
                theme: 'grid',
                styles: {
                    minCellHeight: 5
                }
            })
            doc.save('Evaluación de Desempeño.pdf');
            table.columns([0]).visible(true);
        }
        break;
}
