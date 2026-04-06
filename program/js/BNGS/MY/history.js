switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:

        securityTracking()

        function Get() {
            axios.get(`${url}/MYTracking/GetAll/Product`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $('#table').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'code' },
                                { data: 'billCode' },
                                { data: 'no_conduce' },
                                { data: 'departament' },
                                {
                                    data: 'dateAlmacen',
                                    render: function d(data) {
                                        data = editionDate(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'amount',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat().format(data)
                                        return data
                                    }
                                },
                                { data: 'justify' },
                                { data: 'note' },
                                { data: 'codeP' },
                                { data: 'description' },
                                { data: 'stock' },
                                {
                                    data: 'det_price',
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
                                {
                                    data: 'price_und',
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
                                {
                                    data: 'entry',
                                    render: function formatter(data) {
                                        data = +data
                                        data = Intl.NumberFormat().format(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'exit',
                                    render: function formatter(data) {
                                        data = +data
                                        data = Intl.NumberFormat().format(data)
                                        return data
                                    }
                                },
                                { data: 'user' },
                                { data: 'dateCreate' },
                            ],
                            aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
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
                        Product()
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

        function Entries() {
            var table = $('#table').DataTable();
            table.columns().visible(true);
            table.columns([1, 3, 5,10,11,12,13,14]).visible(false);
            refreshTable('table', `${url}/MYTracking/GetAll/Entry`)
        }

        function Exits() {
            var table = $('#table').DataTable();
            table.columns().visible(true);
            table.columns([0, 2, 4, 6,7,10,11,12,13,14]).visible(false);
            refreshTable('table', `${url}/MYTracking/GetAll/Exit`)

        }

        function Product() {
            var table = $('#table').DataTable();
            table.columns().visible(true);
            table.columns([0, 1, 2, 3, 4, 5, 6, 7]).visible(false);
            refreshTable('table', `${url}/MYTracking/GetAll/Product`)

        }

        function TypeSearch() {
            var select = document.getElementById("TypeSearch").value
            if (select == 'E')
                Entries()
            if (select == 'S')
                Exits()
            if (select == 'P')
                Product()
        }

        function generate() {
            var select = document.getElementById("TypeSearch").value
            var Title = ''
            var val = 0
            if (select == 'E') {
                Title = 'Listado de Entradas'
            }
            if (select == 'S') {
                Title = 'Monitoreo de Salidas'
            }
            if (select == 'P') {
                Title = 'Monitoreo de Productos'
            }
            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Timonth-Roman");
            var y = 20;
            doc.setLineWidth(2);
            doc.text(310, y = y + 30, `${Title}`);

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Timonth-Roman" },
                theme: 'grid',
                styles: {
                    minCellHeight: 5
                }
            })
            window.open(doc.output('bloburl'))
        }
        document.getElementById('TypeSearch').addEventListener("change", function (event) {
            TypeSearch()
        });

        setInterval(() => {
            var rows =document.getElementById("tbody").rows.length
            if(rows == 0){
                Get()
            }
        }, 1000);
        break;
}