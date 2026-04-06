switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        securityH()

        function GetAll() {
            axios.get(`${url}/CATrackings/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $('#table').DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'code' },
                                { data: 'note' },
                                { data: 'name' },
                                { data: 'province' },
                                { data: 'municipality' },
                                { data: 'municipalDistrictID' },
                                { data: 'sector' },
                                { data: 'parcel' },
                                { data: 'dc' },
                                { data: 'area' },
                                {
                                    data: 'estimatedCost',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }
                                },
                                { data: 'ocupation' },
                                { data: 'use' },
                                { data: 'status' },
                                { data: 'initial' },
                                { data: 'conclusion' },
                                { data: 'nota' },
                                { data: 'user' },
                                { data: 'date' },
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

        /* Generar PDF */
        function generate() {

            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Timonth-Roman");
            margins = {
                top: 150,
                bottom: 60,
                left: 40,
                right: 40,
                width: 600
            };
            var y = 20;
            doc.setLineWidth(2);
            doc.text(310, y = y + 30, "Historial de Recuperación");

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: {
                    fontSize: 8,
                    font: "Timonth-Roman"
                },
                theme: 'grid',
            })
            window.open(doc.output('bloburl'))
        }

        break;
}
