switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()
        Departament()

         function Get() {
            axios.get(`${url}/Assistance/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    $('#table').DataTable({
                        //Agregando datos recibidos a aray data
                        data: res.data,

                        //Columnas de las tablas
                        columns: [
                            { data: 'id', "visible": false },
                            { data: 'name' },
                            { data: 'departament' },
                            { data: 'identity' },
                            { data: 'dateEntry' },
                            { data: 'dateExit' },
                            { data: 'dateType' },
                            { data: 'note' },
                            { data: 'totalTime' },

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

                                          },
                         dom: 'Blfrtip',
                            buttons: [
                                {
                                    extend: 'excelHtml5',
                                    text: '<button class="btn btn-success">Excel</button>',
                                },
                               
                            ],

                        "order": [[0, "desc"]],

                    })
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

        function Departament() {
            var select = document.getElementById("Departament");
            removeOptions(select)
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

        function removeOptions(selectElement) {
            var i, L = selectElement.options.length - 1;
            for (i = L; i >= 1; i--) {
                selectElement.remove(i);
            }
        }

        document.getElementById('Departament').addEventListener("change", function (event) {
            var select = document.getElementById("Employed");
            if (document.getElementById('Departament').value == 'Todos') {
            } else {
                removeOptions(select)
                axios.get(`${url}/Employed/GetDepartament/${document.getElementById('Departament').value}`, {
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
                        $(`#Employed`).selectpicker('refresh');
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
        });

        function search() {

            waiting()

            var Departament = document.getElementById('Departament').value
            var Employed = document.getElementById('Employed').value
            var Start = document.getElementById('Start').value
            var Final = document.getElementById('Final').value

            switch (Start, Final, true) {
                default:
                    if (Start == "") Start = null
                    if (Final == "") Final = null
                    refreshTable('table', `${url}/Assistance/Search/${Departament}/${Employed}/${Start}/${Final}`)
                    swal({
                        title: "Asistencias Encontradas",
                        icon: "success",
                        buttons: false,
                        timer: 2000
                    });
                    break;
            }



        }

        // Actualiza la Tabla 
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
        }

        function waiting() {
            swal({
                title: "Espere unos segundos..",
                text: "No presione nada",
                icon: "warning",
                buttons: false
            });
        }


        break;
}